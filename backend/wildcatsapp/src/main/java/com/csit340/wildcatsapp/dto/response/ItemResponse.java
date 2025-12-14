package com.csit340.wildcatsapp.dto.response;

import com.csit340.wildcatsapp.entity.Item;
import com.csit340.wildcatsapp.entity.enums.ItemStatus;
import com.csit340.wildcatsapp.entity.enums.ItemType;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ItemResponse {
    private Long id;
    private ItemType type;
    private String name;
    private String description;
    private String category;
    private String location;
    private LocalDate dateLostOrFound;
    private String imageUrl;
    private ItemStatus status;
    private String reportedBy;
    private String reportedByName;
    private LocalDateTime createdAt;
    
    public static ItemResponse fromEntity(Item item) {
        return ItemResponse.builder()
                .id(item.getId())
                .type(item.getType())
                .name(item.getName())
                .description(item.getDescription())
                .category(item.getCategory())
                .location(item.getLocation())
                .dateLostOrFound(item.getDateLostOrFound())
                .imageUrl(item.getImageUrl())
                .status(item.getStatus())
                .reportedBy(item.getReportedBy().getEmail())
                .reportedByName(item.getReportedBy().getName())
                .createdAt(item.getCreatedAt())
                .build();
    }
}
