package com.csit340.wildcatsapp.dto.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ClaimRequest {
    
    @NotNull(message = "Item ID is required")
    private Long itemId;
    
    @NotBlank(message = "Verification answer is required")
    private String answer;
    
    @NotBlank(message = "Contact information is required")
    private String contactInfo;
}
