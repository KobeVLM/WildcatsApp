package com.csit340.wildcatsapp.dto.request;

import com.csit340.wildcatsapp.entity.enums.ItemType;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ReportItemRequest {
    
    @NotNull(message = "Item type is required")
    private ItemType type;
    
    @NotBlank(message = "Item name is required")
    private String name;
    
    private String description;
    
    @NotBlank(message = "Category is required")
    private String category;
    
    @NotBlank(message = "Location is required")
    private String location;
    
    @NotNull(message = "Date is required")
    private LocalDate dateLostOrFound;
    
    private String imageUrl;
}
