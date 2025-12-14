package com.csit340.wildcatsapp.service;

import com.csit340.wildcatsapp.dto.request.ReportItemRequest;
import com.csit340.wildcatsapp.dto.response.ItemResponse;
import com.csit340.wildcatsapp.entity.Item;
import com.csit340.wildcatsapp.entity.User;
import com.csit340.wildcatsapp.entity.enums.ItemStatus;
import com.csit340.wildcatsapp.entity.enums.ItemType;
import com.csit340.wildcatsapp.exception.ResourceNotFoundException;
import com.csit340.wildcatsapp.exception.UnauthorizedException;
import com.csit340.wildcatsapp.repository.ItemRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ItemService {

    private final ItemRepository itemRepository;
    private final AuthService authService;

    @Transactional
    public ItemResponse createItem(ReportItemRequest request) {
        User currentUser = authService.getCurrentUser();

        Item item = Item.builder()
                .type(request.getType())
                .name(request.getName())
                .description(request.getDescription())
                .category(request.getCategory())
                .location(request.getLocation())
                .dateLostOrFound(request.getDateLostOrFound())
                .imageUrl(request.getImageUrl())
                .status(ItemStatus.PENDING)
                .reportedBy(currentUser)
                .build();

        Item savedItem = itemRepository.save(item);
        return ItemResponse.fromEntity(savedItem);
    }

    public List<ItemResponse> getAllActiveItems(
            ItemType type,
            String category,
            String location,
            LocalDate dateFrom,
            LocalDate dateTo,
            String search
    ) {
        List<Item> items = itemRepository.searchItems(
                ItemStatus.ACTIVE, type, category, location, dateFrom, dateTo, search
        );
        return items.stream()
                .map(ItemResponse::fromEntity)
                .collect(Collectors.toList());
    }

    public ItemResponse getItemById(Long id) {
        Item item = findItemById(id);
        return ItemResponse.fromEntity(item);
    }

    public List<ItemResponse> getUserItems() {
        String email = authService.getCurrentUserEmail();
        List<Item> items = itemRepository.findByReportedByEmailOrderByCreatedAtDesc(email);
        return items.stream()
                .map(ItemResponse::fromEntity)
                .collect(Collectors.toList());
    }

    @Transactional
    public ItemResponse updateItem(Long id, ReportItemRequest request) {
        Item item = findItemById(id);
        User currentUser = authService.getCurrentUser();

        // Check if user owns the item
        if (!item.getReportedBy().getId().equals(currentUser.getId())) {
            throw new UnauthorizedException("You can only update your own items");
        }

        item.setType(request.getType());
        item.setName(request.getName());
        item.setDescription(request.getDescription());
        item.setCategory(request.getCategory());
        item.setLocation(request.getLocation());
        item.setDateLostOrFound(request.getDateLostOrFound());
        if (request.getImageUrl() != null) {
            item.setImageUrl(request.getImageUrl());
        }

        Item savedItem = itemRepository.save(item);
        return ItemResponse.fromEntity(savedItem);
    }

    @Transactional
    public void deleteItem(Long id) {
        Item item = findItemById(id);
        User currentUser = authService.getCurrentUser();

        // Allow deletion if user owns the item or is admin
        boolean isOwner = item.getReportedBy().getId().equals(currentUser.getId());
        boolean isAdmin = currentUser.getRole().name().equals("ADMIN");

        if (!isOwner && !isAdmin) {
            throw new UnauthorizedException("You can only delete your own items");
        }

        itemRepository.delete(item);
    }

    @Transactional
    public ItemResponse updateItemStatus(Long id, ItemStatus status) {
        Item item = findItemById(id);
        item.setStatus(status);
        Item savedItem = itemRepository.save(item);
        return ItemResponse.fromEntity(savedItem);
    }

    public Item findItemById(Long id) {
        return itemRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Item", "id", id));
    }
}
