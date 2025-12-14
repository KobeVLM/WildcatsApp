package com.csit340.wildcatsapp.repository;

import com.csit340.wildcatsapp.entity.Item;
import com.csit340.wildcatsapp.entity.enums.ItemStatus;
import com.csit340.wildcatsapp.entity.enums.ItemType;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;

@Repository
public interface ItemRepository extends JpaRepository<Item, Long> {
    
    List<Item> findByStatus(ItemStatus status);
    
    List<Item> findByStatusOrderByCreatedAtDesc(ItemStatus status);
    
    @Query("SELECT i FROM Item i WHERE i.reportedBy.email = :email ORDER BY i.createdAt DESC")
    List<Item> findByReportedByEmailOrderByCreatedAtDesc(@Param("email") String email);
    
    List<Item> findByTypeAndStatus(ItemType type, ItemStatus status);
    
    List<Item> findByTypeAndStatusOrderByCreatedAtDesc(ItemType type, ItemStatus status);
    
    @Query("SELECT i FROM Item i WHERE i.status = :status " +
           "AND (:type IS NULL OR i.type = :type) " +
           "AND (:category IS NULL OR :category = '' OR i.category = :category) " +
           "AND (:location IS NULL OR :location = '' OR i.location = :location) " +
           "AND (:dateFrom IS NULL OR i.dateLostOrFound >= :dateFrom) " +
           "AND (:dateTo IS NULL OR i.dateLostOrFound <= :dateTo) " +
           "AND (:search IS NULL OR :search = '' OR LOWER(i.name) LIKE LOWER(CONCAT('%', :search, '%')) " +
           "OR LOWER(i.description) LIKE LOWER(CONCAT('%', :search, '%'))) " +
           "ORDER BY i.createdAt DESC")
    List<Item> searchItems(
            @Param("status") ItemStatus status,
            @Param("type") ItemType type,
            @Param("category") String category,
            @Param("location") String location,
            @Param("dateFrom") LocalDate dateFrom,
            @Param("dateTo") LocalDate dateTo,
            @Param("search") String search
    );
    
    @Query("SELECT i FROM Item i WHERE i.dateLostOrFound BETWEEN :from AND :to")
    List<Item> findByDateLostOrFoundBetween(@Param("from") LocalDate from, @Param("to") LocalDate to);
    
    long countByStatus(ItemStatus status);
    
    long countByType(ItemType type);
    
    long countByTypeAndStatus(ItemType type, ItemStatus status);
}
