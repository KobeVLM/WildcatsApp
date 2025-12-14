package com.csit340.wildcatsapp.dto.request;

import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class SuspendUserRequest {
    
    @NotBlank(message = "Suspension reason is required")
    private String reason;
}
