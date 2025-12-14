package com.csit340.wildcatsapp.dto.response;

import com.csit340.wildcatsapp.entity.User;
import com.csit340.wildcatsapp.entity.enums.Role;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class UserResponse {
    private Long id;
    private String email;
    private String name;
    private String studentId;
    private Role role;
    private Boolean suspended;
    private String suspensionReason;
    private LocalDateTime createdAt;
    
    public static UserResponse fromEntity(User user) {
        return UserResponse.builder()
                .id(user.getId())
                .email(user.getEmail())
                .name(user.getName())
                .studentId(user.getStudentId())
                .role(user.getRole())
                .suspended(user.getSuspended())
                .suspensionReason(user.getSuspensionReason())
                .createdAt(user.getCreatedAt())
                .build();
    }
}
