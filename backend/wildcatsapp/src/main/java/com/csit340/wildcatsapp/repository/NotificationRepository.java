package com.csit340.wildcatsapp.repository;

import com.csit340.wildcatsapp.entity.Notification;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface NotificationRepository extends JpaRepository<Notification, Long> {
    
    @Query("SELECT n FROM Notification n WHERE n.user.email = :email ORDER BY n.createdAt DESC")
    List<Notification> findByUserEmailOrderByCreatedAtDesc(@Param("email") String email);
    
    @Query("SELECT n FROM Notification n WHERE n.user.email = :email AND n.read = :read ORDER BY n.createdAt DESC")
    List<Notification> findByUserEmailAndReadOrderByCreatedAtDesc(@Param("email") String email, @Param("read") Boolean read);
    
    @Query("SELECT COUNT(n) FROM Notification n WHERE n.user.email = :email AND n.read = :read")
    long countByUserEmailAndRead(@Param("email") String email, @Param("read") Boolean read);
}
