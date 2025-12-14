package com.wildcats.finder.repository;

import com.wildcats.finder.entity.Claim;
import com.wildcats.finder.entity.Item;
import com.wildcats.finder.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ClaimRepository extends JpaRepository<Claim, String> {
    
    List<Claim> findByClaimant(User claimant);
    
    List<Claim> findByItem(Item item);
    
    @Query("SELECT c FROM Claim c WHERE c.item.reportedBy = :user")
    List<Claim> findClaimsForUserItems(User user);
    
    long count();
}
