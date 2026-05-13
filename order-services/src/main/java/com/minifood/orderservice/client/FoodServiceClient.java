package com.minifood.orderservice.client;

import io.github.resilience4j.circuitbreaker.annotation.CircuitBreaker;
import io.github.resilience4j.retry.annotation.Retry;
import lombok.Data;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestTemplate;

import java.math.BigDecimal;

@Component
@Slf4j
public class FoodServiceClient {

    private final RestTemplate restTemplate;
    private final String foodServiceUrl;

    public FoodServiceClient(RestTemplate restTemplate,
                              @Value("${food.service.url}") String foodServiceUrl) {
        this.restTemplate = restTemplate;
        this.foodServiceUrl = foodServiceUrl;
    }

    @CircuitBreaker(name = "food-client", fallbackMethod = "getFoodFallback")
    @Retry(name = "food-client")
    public FoodDto getFoodById(Long foodId) {
        String url = foodServiceUrl + "/foods/" + foodId;
        log.info("[CB] Calling Food Service: {}", url);
        FoodDto food = restTemplate.getForObject(url, FoodDto.class);
        log.info("[CB] Food Service responded: {}", food != null ? food.getName() : "null");
        return food;
    }

    // Fallback: trả về DTO tối thiểu khi Food Service không phản hồi
    public FoodDto getFoodFallback(Long foodId, Throwable ex) {
        log.warn("[CB] Food Service CIRCUIT OPEN for foodId={}. Reason: {}", foodId, ex.getMessage());
        throw new RuntimeException("Food Service không phản hồi (Circuit Open). FoodId=" + foodId);
    }

    @Data
    public static class FoodDto {
        private Long id;
        private String name;
        private String description;
        private BigDecimal price;
        private String category;
        private boolean available;
    }
}
