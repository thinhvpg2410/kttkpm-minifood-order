package com.minifood.foodservice.service;

import com.minifood.foodservice.model.Food;
import com.minifood.foodservice.repository.FoodRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
@Slf4j
public class FoodService {

    private final FoodRepository foodRepository;

    public List<Food> getAllFoods() {
        return foodRepository.findAll();
    }

    public List<Food> getAvailableFoods() {
        return foodRepository.findByAvailableTrue();
    }

    public Food getFoodById(Long id) {
        return foodRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Food not found: " + id));
    }

    public Food createFood(Food food) {
        Food saved = foodRepository.save(food);
        log.info("New food created: {} - {}", saved.getId(), saved.getName());
        return saved;
    }

    public Food updateFood(Long id, Food updated) {
        Food existing = getFoodById(id);
        existing.setName(updated.getName());
        existing.setDescription(updated.getDescription());
        existing.setPrice(updated.getPrice());
        existing.setCategory(updated.getCategory());
        existing.setImageUrl(updated.getImageUrl());
        existing.setAvailable(updated.isAvailable());
        Food saved = foodRepository.save(existing);
        log.info("Food updated: {} - {}", saved.getId(), saved.getName());
        return saved;
    }

    public void deleteFood(Long id) {
        foodRepository.deleteById(id);
        log.info("Food deleted: {}", id);
    }
}
