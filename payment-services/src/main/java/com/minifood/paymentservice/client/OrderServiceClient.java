package com.minifood.paymentservice.client;

import io.github.resilience4j.circuitbreaker.annotation.CircuitBreaker;
import io.github.resilience4j.retry.annotation.Retry;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestTemplate;

import java.util.Map;

@Component
@Slf4j
public class OrderServiceClient {

    private final RestTemplate restTemplate;
    private final String orderServiceUrl;

    public OrderServiceClient(RestTemplate restTemplate,
                               @Value("${order.service.url}") String orderServiceUrl) {
        this.restTemplate = restTemplate;
        this.orderServiceUrl = orderServiceUrl;
    }

    @CircuitBreaker(name = "order-client", fallbackMethod = "updateOrderStatusFallback")
    @Retry(name = "order-client")
    public void updateOrderStatus(Long orderId, String status) {
        String url = orderServiceUrl + "/orders/" + orderId + "/status";
        log.info("[CB] Calling Order Service to update order #{} -> {}", orderId, status);
        restTemplate.put(url, Map.of("status", status));
        log.info("[CB] Order Service updated order #{} to {}", orderId, status);
    }

    // Fallback: log cảnh báo nhưng không fail toàn bộ giao dịch thanh toán
    public void updateOrderStatusFallback(Long orderId, String status, Throwable ex) {
        log.error("[CB] Order Service CIRCUIT OPEN. Cannot update order #{} to {}. Reason: {}",
                orderId, status, ex.getMessage());
        // Payment vẫn thành công, nhưng order status sẽ được sync sau
    }
}
