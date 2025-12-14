package com.csit340.wildcatsapp.repository;

import com.csit340.wildcatsapp.entity.Claim;
import com.csit340.wildcatsapp.entity.enums.ClaimStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ClaimRepository extends JpaRepository<Claim, Long> {
    
    @Query("SELECT c FROM Claim c WHERE c.claimant.email = :email ORDER BY c.createdAt DESC")
    List<Claim> findByClaimantEmailOrderByCreatedAtDesc(@Param("email") String email);
    
    @Query("SELECT c FROM Claim c WHERE c.item.id = :itemId ORDER BY c.createdAt DESC")
    List<Claim> findByItemIdOrderByCreatedAtDesc(@Param("itemId") Long itemId);
    
    List<Claim> findByStatus(ClaimStatus status);
    
    @Query("SELECT c FROM Claim c WHERE c.item.reportedBy.email = :email ORDER BY c.createdAt DESC")
    List<Claim> findByItemReportedByEmailOrderByCreatedAtDesc(@Param("email") String email);
    
    @Query("SELECT c FROM Claim c WHERE c.item.reportedBy.email = :email AND c.status = :status ORDER BY c.createdAt DESC")
    List<Claim> findByItemReportedByEmailAndStatusOrderByCreatedAtDesc(@Param("email") String email, @Param("status") ClaimStatus status);
    
    long countByStatus(ClaimStatus status);
    
    @Query("SELECT CASE WHEN COUNT(c) > 0 THEN true ELSE false END FROM Claim c WHERE c.item.id = :itemId AND c.claimant.email = :email")
    boolean existsByItemIdAndClaimantEmail(@Param("itemId") Long itemId, @Param("email") String email);
}
