package com.wildcats.finder.repository;

import com.wildcats.finder.entity.Item;
import com.wildcats.finder.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ItemRepository extends JpaRepository<Item, String>, JpaSpecificationExecutor<Item> {
    
    List<Item> findByReportedBy(User user);
    
    List<Item> findByStatus(Item.ItemStatus status);
    
    List<Item> findByType(Item.ItemType type);
    
    List<Item> findByStatusAndType(Item.ItemStatus status, Item.ItemType type);
    
    long countByStatus(Item.ItemStatus status);
    
    long countByType(Item.ItemType type);
}
