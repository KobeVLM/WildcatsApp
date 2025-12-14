package com.csit340.wildcatsapp.controller;

import com.csit340.wildcatsapp.dto.request.ClaimRequest;
import com.csit340.wildcatsapp.dto.request.RejectClaimRequest;
import com.csit340.wildcatsapp.dto.response.ClaimResponse;
import com.csit340.wildcatsapp.dto.response.MessageResponse;
import com.csit340.wildcatsapp.service.ClaimService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/claims")
@RequiredArgsConstructor
public class ClaimController {

    private final ClaimService claimService;

    @PostMapping
    public ResponseEntity<ClaimResponse> createClaim(@Valid @RequestBody ClaimRequest request) {
        ClaimResponse claim = claimService.createClaim(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(claim);
    }

    @GetMapping("/my-claims")
    public ResponseEntity<List<ClaimResponse>> getMyClaims() {
        List<ClaimResponse> claims = claimService.getMyClaims();
        return ResponseEntity.ok(claims);
    }

    @GetMapping("/on-my-items")
    public ResponseEntity<List<ClaimResponse>> getClaimsOnMyItems() {
        List<ClaimResponse> claims = claimService.getClaimsOnMyItems();
        return ResponseEntity.ok(claims);
    }

    @PutMapping("/{id}/approve")
    public ResponseEntity<ClaimResponse> approveClaim(@PathVariable Long id) {
        ClaimResponse claim = claimService.approveClaim(id);
        return ResponseEntity.ok(claim);
    }

    @PutMapping("/{id}/reject")
    public ResponseEntity<ClaimResponse> rejectClaim(
            @PathVariable Long id,
            @Valid @RequestBody RejectClaimRequest request
    ) {
        ClaimResponse claim = claimService.rejectClaim(id, request.getReason());
        return ResponseEntity.ok(claim);
    }

    @PutMapping("/items/{itemId}/mark-returned")
    public ResponseEntity<MessageResponse> markAsReturned(@PathVariable Long itemId) {
        claimService.markAsReturned(itemId);
        return ResponseEntity.ok(MessageResponse.of("Item marked as returned"));
    }
}
