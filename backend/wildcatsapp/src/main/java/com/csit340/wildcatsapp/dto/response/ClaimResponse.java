package com.csit340.wildcatsapp.dto.response;

import com.csit340.wildcatsapp.entity.Claim;
import com.csit340.wildcatsapp.entity.enums.ClaimStatus;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ClaimResponse {
    private Long id;
    private Long itemId;
    private String itemName;
    private String claimantEmail;
    private String claimantName;
    private String answer;
    private String contactInfo;
    private ClaimStatus status;
    private String rejectionReason;
    private LocalDateTime createdAt;
    private LocalDateTime reviewedAt;
    
    public static ClaimResponse fromEntity(Claim claim) {
        return ClaimResponse.builder()
                .id(claim.getId())
                .itemId(claim.getItem().getId())
                .itemName(claim.getItem().getName())
                .claimantEmail(claim.getClaimant().getEmail())
                .claimantName(claim.getClaimant().getName())
                .answer(claim.getAnswer())
                .contactInfo(claim.getContactInfo())
                .status(claim.getStatus())
                .rejectionReason(claim.getRejectionReason())
                .createdAt(claim.getCreatedAt())
                .reviewedAt(claim.getReviewedAt())
                .build();
    }
}
