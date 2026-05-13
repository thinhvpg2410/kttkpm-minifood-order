package com.minifood.paymentservice.dto;

import com.minifood.paymentservice.model.Payment;
import lombok.Data;

import java.math.BigDecimal;

@Data
public class PaymentRequest {
    private Long orderId;
    private Long userId;
    private String username;
    private Payment.PaymentMethod method;
    private BigDecimal amount;
}
