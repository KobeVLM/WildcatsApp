package com.csit340.wildcatsapp.service;

import com.csit340.wildcatsapp.dto.request.ClaimRequest;
import com.csit340.wildcatsapp.dto.response.ClaimResponse;
import com.csit340.wildcatsapp.entity.Claim;
import com.csit340.wildcatsapp.entity.Item;
import com.csit340.wildcatsapp.entity.User;
import com.csit340.wildcatsapp.entity.enums.ClaimStatus;
import com.csit340.wildcatsapp.entity.enums.ItemStatus;
import com.csit340.wildcatsapp.entity.enums.NotificationType;
import com.csit340.wildcatsapp.exception.ResourceNotFoundException;
import com.csit340.wildcatsapp.exception.UnauthorizedException;
import com.csit340.wildcatsapp.repository.ClaimRepository;
import com.csit340.wildcatsapp.repository.ItemRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ClaimService {

    private final ClaimRepository claimRepository;
    private final ItemRepository itemRepository;
    private final AuthService authService;
    private final NotificationService notificationService;

    @Transactional
    public ClaimResponse createClaim(ClaimRequest request) {
        User currentUser = authService.getCurrentUser();
        Item item = itemRepository.findById(request.getItemId())
                .orElseThrow(() -> new ResourceNotFoundException("Item", "id", request.getItemId()));

        // Check if user is not claiming their own item
        if (item.getReportedBy().getId().equals(currentUser.getId())) {
            throw new UnauthorizedException("You cannot claim your own item");
        }

        // Check if item is active
        if (item.getStatus() != ItemStatus.ACTIVE) {
            throw new UnauthorizedException("This item is not available for claims");
        }

        // Check if user already claimed this item
        if (claimRepository.existsByItemIdAndClaimantEmail(item.getId(), currentUser.getEmail())) {
            throw new UnauthorizedException("You have already submitted a claim for this item");
        }

        Claim claim = Claim.builder()
                .item(item)
                .claimant(currentUser)
                .answer(request.getAnswer())
                .contactInfo(request.getContactInfo())
                .status(ClaimStatus.PENDING)
                .build();

        Claim savedClaim = claimRepository.save(claim);

        // Notify item owner
        notificationService.sendNotification(
                item.getReportedBy(),
                NotificationType.CLAIM,
                "New claim received for your item: " + item.getName()
        );

        return ClaimResponse.fromEntity(savedClaim);
    }

    public List<ClaimResponse> getMyClaims() {
        String email = authService.getCurrentUserEmail();
        List<Claim> claims = claimRepository.findByClaimantEmailOrderByCreatedAtDesc(email);
        return claims.stream()
                .map(ClaimResponse::fromEntity)
                .collect(Collectors.toList());
    }

    public List<ClaimResponse> getClaimsOnMyItems() {
        String email = authService.getCurrentUserEmail();
        List<Claim> claims = claimRepository.findByItemReportedByEmailOrderByCreatedAtDesc(email);
        return claims.stream()
                .map(ClaimResponse::fromEntity)
                .collect(Collectors.toList());
    }

    @Transactional
    public ClaimResponse approveClaim(Long claimId) {
        User currentUser = authService.getCurrentUser();
        Claim claim = findClaimById(claimId);

        // Verify current user owns the item
        if (!claim.getItem().getReportedBy().getId().equals(currentUser.getId())) {
            throw new UnauthorizedException("You can only approve claims on your own items");
        }

        claim.setStatus(ClaimStatus.APPROVED);
        claim.setReviewedAt(LocalDateTime.now());
        Claim savedClaim = claimRepository.save(claim);

        // Update item status to CLAIMED so it no longer appears in home/search pages
        Item item = claim.getItem();
        item.setStatus(ItemStatus.CLAIMED);
        itemRepository.save(item);

        // Notify claimant
        notificationService.sendNotification(
                claim.getClaimant(),
                NotificationType.CLAIM,
                "Your claim for '" + claim.getItem().getName() + "' has been approved! Contact the owner for pickup."
        );

        return ClaimResponse.fromEntity(savedClaim);
    }

    @Transactional
    public ClaimResponse rejectClaim(Long claimId, String reason) {
        User currentUser = authService.getCurrentUser();
        Claim claim = findClaimById(claimId);

        // Verify current user owns the item
        if (!claim.getItem().getReportedBy().getId().equals(currentUser.getId())) {
            throw new UnauthorizedException("You can only reject claims on your own items");
        }

        claim.setStatus(ClaimStatus.REJECTED);
        claim.setRejectionReason(reason);
        claim.setReviewedAt(LocalDateTime.now());
        Claim savedClaim = claimRepository.save(claim);

        // Notify claimant
        notificationService.sendNotification(
                claim.getClaimant(),
                NotificationType.CLAIM,
                "Your claim for '" + claim.getItem().getName() + "' was rejected: " + reason
        );

        return ClaimResponse.fromEntity(savedClaim);
    }

    @Transactional
    public void markAsReturned(Long itemId) {
        User currentUser = authService.getCurrentUser();
        Item item = itemRepository.findById(itemId)
                .orElseThrow(() -> new ResourceNotFoundException("Item", "id", itemId));

        // Verify current user owns the item
        if (!item.getReportedBy().getId().equals(currentUser.getId())) {
            throw new UnauthorizedException("You can only mark your own items as returned");
        }

        item.setStatus(ItemStatus.CLAIMED);
        itemRepository.save(item);
    }

    private Claim findClaimById(Long id) {
        return claimRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Claim", "id", id));
    }
}
