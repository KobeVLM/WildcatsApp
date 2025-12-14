package com.csit340.wildcatsapp.dto.response;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class AdminStatsResponse {
    private long totalItems;
    private long pendingItems;
    private long activeItems;
    private long claimedItems;
    private long lostItems;
    private long foundItems;
    private long totalUsers;
    private long suspendedUsers;
    private long totalClaims;
    private long pendingClaims;
}
