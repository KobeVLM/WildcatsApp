package com.csit340.wildcatsapp.controller;

import com.csit340.wildcatsapp.dto.request.LoginRequest;
import com.csit340.wildcatsapp.dto.request.RegisterRequest;
import com.csit340.wildcatsapp.dto.response.LoginResponse;
import com.csit340.wildcatsapp.dto.response.MessageResponse;
import com.csit340.wildcatsapp.dto.response.UserResponse;
import com.csit340.wildcatsapp.service.AuthService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {

    private final AuthService authService;

    @PostMapping("/register")
    public ResponseEntity<UserResponse> register(@Valid @RequestBody RegisterRequest request) {
        UserResponse response = authService.register(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    @PostMapping("/login")
    public ResponseEntity<LoginResponse> login(@Valid @RequestBody LoginRequest request) {
        LoginResponse response = authService.login(request);
        return ResponseEntity.ok(response);
    }

    @PostMapping("/logout")
    public ResponseEntity<MessageResponse> logout() {
        // JWT tokens are stateless, so logout is handled on frontend
        // This endpoint is here for API completeness
        return ResponseEntity.ok(MessageResponse.of("Logged out successfully"));
    }
}
