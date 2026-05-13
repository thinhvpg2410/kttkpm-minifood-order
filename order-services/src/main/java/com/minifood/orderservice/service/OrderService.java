package com.minifood.orderservice.service;

import com.minifood.orderservice.client.FoodServiceClient;
import com.minifood.orderservice.client.UserServiceClient;
import com.minifood.orderservice.dto.CreateOrderRequest;
import com.minifood.orderservice.model.Order;
import com.minifood.orderservice.model.OrderItem;
import com.minifood.orderservice.repository.OrderRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Service
@RequiredArgsConstructor
@Slf4j
public class OrderService {

    private final OrderRepository orderRepository;
    private final FoodServiceClient foodServiceClient;
    private final UserServiceClient userServiceClient;

    @org.springframework.transaction.annotation.Transactional
    public Order createOrder(CreateOrderRequest request) {
        // Step 1: Validate user via User Service
        boolean userValid = userServiceClient.validateUser(request.getUserId());
        if (!userValid) {
            throw new RuntimeException("Invalid user: " + request.getUserId());
        }

        // Step 2: Build Order object (NOT saved yet)
        Order order = new Order();
        order.setUserId(request.getUserId());
        order.setUsername(request.getUsername());
        order.setNote(request.getNote());
        order.setStatus(Order.OrderStatus.PENDING);
        order.setCreatedAt(LocalDateTime.now());
        order.setUpdatedAt(LocalDateTime.now());

        // Step 3: Fetch food info + build items + calculate total
        List<OrderItem> orderItems = new ArrayList<>();
        BigDecimal totalAmount = BigDecimal.ZERO;

        for (CreateOrderRequest.OrderItemRequest itemReq : request.getItems()) {
            FoodServiceClient.FoodDto food = foodServiceClient.getFoodById(itemReq.getFoodId());

            OrderItem item = new OrderItem();
            item.setOrder(order);           // link to transient order (cascade handles it)
            item.setFoodId(food.getId());
            item.setFoodName(food.getName());
            item.setFoodPrice(food.getPrice());
            item.setQuantity(itemReq.getQuantity());
            item.setSubtotal(food.getPrice().multiply(BigDecimal.valueOf(itemReq.getQuantity())));

            orderItems.add(item);
            totalAmount = totalAmount.add(item.getSubtotal());
        }

        // Step 4: Set totalAmount + items, THEN save once (cascade persists items too)
        order.setTotalAmount(totalAmount);
        order.setItems(orderItems);
        Order savedOrder = orderRepository.save(order);

        log.info("✅ Order #{} created for user {} - Total: {}đ",
                savedOrder.getId(), request.getUsername(), totalAmount);
        return savedOrder;
    }


    public List<Order> getAllOrders() {
        return orderRepository.findAll();
    }

    public List<Order> getOrdersByUser(Long userId) {
        return orderRepository.findByUserId(userId);
    }

    public Order getOrderById(Long id) {
        return orderRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Order not found: " + id));
    }

    public Order updateOrderStatus(Long id, Order.OrderStatus newStatus) {
        Order order = getOrderById(id);
        order.setStatus(newStatus);
        order.setUpdatedAt(LocalDateTime.now());
        Order updated = orderRepository.save(order);
        log.info("Order #{} status updated to {}", id, newStatus);
        return updated;
    }
}
