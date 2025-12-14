package com.wildcats.finder.repository;

import com.wildcats.finder.entity.OtpVerification;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.Optional;

@Repository
public interface OtpVerificationRepository extends JpaRepository<OtpVerification, String> {
    
    Optional<OtpVerification> findByEmailAndOtpAndVerifiedFalse(String email, String otp);
    
    void deleteByEmailAndVerifiedFalse(String email);
    
    void deleteByExpiresAtBefore(LocalDateTime dateTime);
}
