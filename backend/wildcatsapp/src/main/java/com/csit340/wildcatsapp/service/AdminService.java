package com.csit340.wildcatsapp.service;

import com.csit340.wildcatsapp.dto.response.AdminStatsResponse;
import com.csit340.wildcatsapp.dto.response.ItemResponse;
import com.csit340.wildcatsapp.dto.response.UserResponse;
import com.csit340.wildcatsapp.entity.Item;
import com.csit340.wildcatsapp.entity.User;
import com.csit340.wildcatsapp.entity.enums.ClaimStatus;
import com.csit340.wildcatsapp.entity.enums.ItemStatus;
import com.csit340.wildcatsapp.entity.enums.ItemType;
import com.csit340.wildcatsapp.entity.enums.NotificationType;
import com.csit340.wildcatsapp.exception.ResourceNotFoundException;
import com.csit340.wildcatsapp.exception.UnauthorizedException;
import com.csit340.wildcatsapp.repository.ClaimRepository;
import com.csit340.wildcatsapp.repository.ItemRepository;
import com.csit340.wildcatsapp.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class AdminService {

    private final UserRepository userRepository;
    private final ItemRepository itemRepository;
    private final ClaimRepository claimRepository;
    private final NotificationService notificationService;
    private final AuthService authService;

    public AdminStatsResponse getStatistics() {
        return AdminStatsResponse.builder()
                .totalItems(itemRepository.count())
                .pendingItems(itemRepository.countByStatus(ItemStatus.PENDING))
                .activeItems(itemRepository.countByStatus(ItemStatus.ACTIVE))
                .claimedItems(itemRepository.countByStatus(ItemStatus.CLAIMED))
                .lostItems(itemRepository.countByType(ItemType.LOST))
                .foundItems(itemRepository.countByType(ItemType.FOUND))
                .totalUsers(userRepository.count())
                .suspendedUsers(userRepository.findBySuspended(true).size())
                .totalClaims(claimRepository.count())
                .pendingClaims(claimRepository.countByStatus(ClaimStatus.PENDING))
                .build();
    }

    public List<ItemResponse> getPendingItems() {
        List<Item> items = itemRepository.findByStatusOrderByCreatedAtDesc(ItemStatus.PENDING);
        return items.stream()
                .map(ItemResponse::fromEntity)
                .collect(Collectors.toList());
    }

    @Transactional
    public ItemResponse approveItem(Long itemId) {
        Item item = itemRepository.findById(itemId)
                .orElseThrow(() -> new ResourceNotFoundException("Item", "id", itemId));

        item.setStatus(ItemStatus.ACTIVE);
        Item savedItem = itemRepository.save(item);

        // Notify item reporter
        notificationService.sendNotification(
                item.getReportedBy(),
                NotificationType.ADMIN,
                "Your item '" + item.getName() + "' has been approved and is now visible to others."
        );

        return ItemResponse.fromEntity(savedItem);
    }

    @Transactional
    public void rejectItem(Long itemId) {
        Item item = itemRepository.findById(itemId)
                .orElseThrow(() -> new ResourceNotFoundException("Item", "id", itemId));

        User reporter = item.getReportedBy();
        String itemName = item.getName();

        itemRepository.delete(item);

        // Notify item reporter
        notificationService.sendNotification(
                reporter,
                NotificationType.ADMIN,
                "Your item '" + itemName + "' has been rejected and removed."
        );
    }

    @Transactional
    public void deleteItem(Long itemId) {
        Item item = itemRepository.findById(itemId)
                .orElseThrow(() -> new ResourceNotFoundException("Item", "id", itemId));

        itemRepository.delete(item);
    }

    public List<UserResponse> getAllUsers() {
        List<User> users = userRepository.findAllByOrderByCreatedAtDesc();
        return users.stream()
                .map(UserResponse::fromEntity)
                .collect(Collectors.toList());
    }

    @Transactional
    public UserResponse suspendUser(Long userId, String reason) {
        User user = findUserById(userId);
        User currentUser = authService.getCurrentUser();

        // Prevent self-suspension
        if (user.getId().equals(currentUser.getId())) {
            throw new UnauthorizedException("You cannot suspend yourself");
        }

        user.setSuspended(true);
        user.setSuspensionReason(reason);
        User savedUser = userRepository.save(user);

        // Notify user
        notificationService.sendNotification(
                user,
                NotificationType.ADMIN,
                "Your account has been suspended: " + reason
        );

        return UserResponse.fromEntity(savedUser);
    }

    @Transactional
    public UserResponse unsuspendUser(Long userId) {
        User user = findUserById(userId);

        user.setSuspended(false);
        user.setSuspensionReason(null);
        User savedUser = userRepository.save(user);

        // Notify user
        notificationService.sendNotification(
                user,
                NotificationType.ADMIN,
                "Your account has been unsuspended. You can now access the platform."
        );

        return UserResponse.fromEntity(savedUser);
    }

    @Transactional
    public void deleteUser(Long userId) {
        User user = findUserById(userId);
        User currentUser = authService.getCurrentUser();

        // Prevent self-deletion
        if (user.getId().equals(currentUser.getId())) {
            throw new UnauthorizedException("You cannot delete yourself");
        }

        userRepository.delete(user);
    }

    private User findUserById(Long id) {
        return userRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("User", "id", id));
    }
}
