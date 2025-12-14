package com.csit340.wildcatsapp.service;

import com.csit340.wildcatsapp.dto.response.NotificationResponse;
import com.csit340.wildcatsapp.entity.Notification;
import com.csit340.wildcatsapp.entity.User;
import com.csit340.wildcatsapp.entity.enums.NotificationType;
import com.csit340.wildcatsapp.exception.ResourceNotFoundException;
import com.csit340.wildcatsapp.exception.UnauthorizedException;
import com.csit340.wildcatsapp.repository.NotificationRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class NotificationService {

    private final NotificationRepository notificationRepository;
    private final AuthService authService;

    @Transactional
    public void sendNotification(User user, NotificationType type, String message) {
        Notification notification = Notification.builder()
                .user(user)
                .type(type)
                .message(message)
                .read(false)
                .build();

        notificationRepository.save(notification);
    }

    public List<NotificationResponse> getUserNotifications() {
        String email = authService.getCurrentUserEmail();
        List<Notification> notifications = notificationRepository.findByUserEmailOrderByCreatedAtDesc(email);
        return notifications.stream()
                .map(NotificationResponse::fromEntity)
                .collect(Collectors.toList());
    }

    public long getUnreadCount() {
        String email = authService.getCurrentUserEmail();
        return notificationRepository.countByUserEmailAndRead(email, false);
    }

    @Transactional
    public NotificationResponse markAsRead(Long notificationId) {
        Notification notification = findNotificationById(notificationId);
        verifyOwnership(notification);

        notification.setRead(true);
        Notification savedNotification = notificationRepository.save(notification);
        return NotificationResponse.fromEntity(savedNotification);
    }

    @Transactional
    public void deleteNotification(Long notificationId) {
        Notification notification = findNotificationById(notificationId);
        verifyOwnership(notification);

        notificationRepository.delete(notification);
    }

    private Notification findNotificationById(Long id) {
        return notificationRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Notification", "id", id));
    }

    private void verifyOwnership(Notification notification) {
        String currentEmail = authService.getCurrentUserEmail();
        if (!notification.getUser().getEmail().equals(currentEmail)) {
            throw new UnauthorizedException("You can only access your own notifications");
        }
    }
}
