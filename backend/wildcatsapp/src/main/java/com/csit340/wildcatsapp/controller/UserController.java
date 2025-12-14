package com.csit340.wildcatsapp.controller;

import com.csit340.wildcatsapp.dto.request.ChangePasswordRequest;
import com.csit340.wildcatsapp.dto.request.UpdateProfileRequest;
import com.csit340.wildcatsapp.dto.response.MessageResponse;
import com.csit340.wildcatsapp.dto.response.UserResponse;
import com.csit340.wildcatsapp.service.UserService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/users")
@RequiredArgsConstructor
public class UserController {

    private final UserService userService;

    @GetMapping("/profile")
    public ResponseEntity<UserResponse> getProfile() {
        UserResponse user = userService.getProfile();
        return ResponseEntity.ok(user);
    }

    @PutMapping("/profile")
    public ResponseEntity<UserResponse> updateProfile(@RequestBody UpdateProfileRequest request) {
        UserResponse user = userService.updateProfile(request);
        return ResponseEntity.ok(user);
    }

    @PutMapping("/change-password")
    public ResponseEntity<MessageResponse> changePassword(@Valid @RequestBody ChangePasswordRequest request) {
        userService.changePassword(request);
        return ResponseEntity.ok(MessageResponse.of("Password changed successfully"));
    }

    @DeleteMapping("/account")
    public ResponseEntity<MessageResponse> deleteAccount() {
        userService.deleteAccount();
        return ResponseEntity.ok(MessageResponse.of("Account deleted successfully"));
    }
}
