package com.csit340.wildcatsapp.controller;

import com.csit340.wildcatsapp.dto.request.SuspendUserRequest;
import com.csit340.wildcatsapp.dto.response.AdminStatsResponse;
import com.csit340.wildcatsapp.dto.response.ItemResponse;
import com.csit340.wildcatsapp.dto.response.MessageResponse;
import com.csit340.wildcatsapp.dto.response.UserResponse;
import com.csit340.wildcatsapp.service.AdminService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin")
@RequiredArgsConstructor
public class AdminController {

    private final AdminService adminService;

    @GetMapping("/stats")
    public ResponseEntity<AdminStatsResponse> getStatistics() {
        AdminStatsResponse stats = adminService.getStatistics();
        return ResponseEntity.ok(stats);
    }

    @GetMapping("/items/pending")
    public ResponseEntity<List<ItemResponse>> getPendingItems() {
        List<ItemResponse> items = adminService.getPendingItems();
        return ResponseEntity.ok(items);
    }

    @PutMapping("/items/{id}/approve")
    public ResponseEntity<ItemResponse> approveItem(@PathVariable Long id) {
        ItemResponse item = adminService.approveItem(id);
        return ResponseEntity.ok(item);
    }

    @PutMapping("/items/{id}/reject")
    public ResponseEntity<MessageResponse> rejectItem(@PathVariable Long id) {
        adminService.rejectItem(id);
        return ResponseEntity.ok(MessageResponse.of("Item rejected and removed"));
    }

    @DeleteMapping("/items/{id}")
    public ResponseEntity<MessageResponse> deleteItem(@PathVariable Long id) {
        adminService.deleteItem(id);
        return ResponseEntity.ok(MessageResponse.of("Item deleted successfully"));
    }

    @GetMapping("/users")
    public ResponseEntity<List<UserResponse>> getAllUsers() {
        List<UserResponse> users = adminService.getAllUsers();
        return ResponseEntity.ok(users);
    }

    @PutMapping("/users/{id}/suspend")
    public ResponseEntity<UserResponse> suspendUser(
            @PathVariable Long id,
            @Valid @RequestBody SuspendUserRequest request
    ) {
        UserResponse user = adminService.suspendUser(id, request.getReason());
        return ResponseEntity.ok(user);
    }

    @PutMapping("/users/{id}/unsuspend")
    public ResponseEntity<UserResponse> unsuspendUser(@PathVariable Long id) {
        UserResponse user = adminService.unsuspendUser(id);
        return ResponseEntity.ok(user);
    }

    @DeleteMapping("/users/{id}")
    public ResponseEntity<MessageResponse> deleteUser(@PathVariable Long id) {
        adminService.deleteUser(id);
        return ResponseEntity.ok(MessageResponse.of("User deleted successfully"));
    }
}
