package com.csit340.wildcatsapp.service;

import com.csit340.wildcatsapp.dto.request.ChangePasswordRequest;
import com.csit340.wildcatsapp.dto.request.UpdateProfileRequest;
import com.csit340.wildcatsapp.dto.response.UserResponse;
import com.csit340.wildcatsapp.entity.User;
import com.csit340.wildcatsapp.exception.InvalidCredentialsException;
import com.csit340.wildcatsapp.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class UserService {

    private final UserRepository userRepository;
    private final AuthService authService;
    private final PasswordEncoder passwordEncoder;

    public UserResponse getProfile() {
        User user = authService.getCurrentUser();
        return UserResponse.fromEntity(user);
    }

    @Transactional
    public UserResponse updateProfile(UpdateProfileRequest request) {
        User user = authService.getCurrentUser();

        if (request.getName() != null && !request.getName().isEmpty()) {
            user.setName(request.getName());
        }
        if (request.getStudentId() != null && !request.getStudentId().isEmpty()) {
            user.setStudentId(request.getStudentId());
        }

        User savedUser = userRepository.save(user);
        return UserResponse.fromEntity(savedUser);
    }

    @Transactional
    public void changePassword(ChangePasswordRequest request) {
        User user = authService.getCurrentUser();

        // Verify old password
        if (!passwordEncoder.matches(request.getOldPassword(), user.getPassword())) {
            throw new InvalidCredentialsException("Current password is incorrect");
        }

        // Update password
        user.setPassword(passwordEncoder.encode(request.getNewPassword()));
        userRepository.save(user);
    }

    @Transactional
    public void deleteAccount() {
        User user = authService.getCurrentUser();
        userRepository.delete(user);
    }
}
