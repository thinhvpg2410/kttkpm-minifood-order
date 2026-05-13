package com.minifood.orderservice.dto;

import lombok.Data;

import java.util.List;

@Data
public class CreateOrderRequest {
    private Long userId;
    private String username;
    private String note;
    private List<OrderItemRequest> items;

    @Data
    public static class OrderItemRequest {
        private Long foodId;
        private Integer quantity;
    }
}
