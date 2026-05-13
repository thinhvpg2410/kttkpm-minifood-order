package com.minifood.orderservice.client;

import io.github.resilience4j.circuitbreaker.annotation.CircuitBreaker;
import io.github.resilience4j.retry.annotation.Retry;
import lombok.Data;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestTemplate;

@Component
@Slf4j
public class UserServiceClient {

    private final RestTemplate restTemplate;
    private final String userServiceUrl;

    public UserServiceClient(RestTemplate restTemplate,
                              @Value("${user.service.url}") String userServiceUrl) {
        this.restTemplate = restTemplate;
        this.userServiceUrl = userServiceUrl;
    }

    @CircuitBreaker(name = "user-client", fallbackMethod = "validateUserFallback")
    @Retry(name = "user-client")
    public boolean validateUser(Long userId) {
        String url = userServiceUrl + "/users/" + userId + "/validate";
        log.info("[CB] Calling User Service: {}", url);
        ValidateResponse response = restTemplate.getForObject(url, ValidateResponse.class);
        boolean valid = response != null && response.isValid();
        log.info("[CB] User Service validation for userId={}: {}", userId, valid);
        return valid;
    }

    // Fallback: fail-open (cho phép qua) khi User Service down
    public boolean validateUserFallback(Long userId, Throwable ex) {
        log.warn("[CB] User Service CIRCUIT OPEN for userId={}. Reason: {}. Using fail-open.", userId, ex.getMessage());
        return true; // fail-open: vẫn cho tạo order khi User Service tạm thời down
    }

    @Data
    public static class ValidateResponse {
        private boolean valid;
    }
}
