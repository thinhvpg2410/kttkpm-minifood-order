package com.minifood.paymentservice.service;

import com.minifood.paymentservice.client.OrderServiceClient;
import com.minifood.paymentservice.dto.PaymentRequest;
import com.minifood.paymentservice.model.Payment;
import com.minifood.paymentservice.repository.PaymentRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
@Slf4j
public class PaymentService {

    private final PaymentRepository paymentRepository;
    private final OrderServiceClient orderServiceClient;
    private final NotificationService notificationService;

    public Payment processPayment(PaymentRequest request) {
        // Create payment record
        Payment payment = new Payment();
        payment.setOrderId(request.getOrderId());
        payment.setUserId(request.getUserId());
        payment.setUsername(request.getUsername());
        payment.setMethod(request.getMethod());
        payment.setAmount(request.getAmount());
        payment.setCreatedAt(LocalDateTime.now());

        // Simulate payment processing
        boolean paymentSuccess = simulatePayment(request.getMethod());

        if (paymentSuccess) {
            payment.setStatus(Payment.PaymentStatus.SUCCESS);
            payment.setTransactionRef("TXN-" + UUID.randomUUID().toString().substring(0, 8).toUpperCase());

            // Update order status to PAID via Order Service
            orderServiceClient.updateOrderStatus(request.getOrderId(), "PAID");

            // Send success notification
            notificationService.sendOrderSuccessNotification(
                    request.getUsername(),
                    request.getOrderId(),
                    request.getMethod().name()
            );

            log.info("✅ Payment SUCCESS for order #{} - Method: {} - Ref: {}",
                    request.getOrderId(), request.getMethod(), payment.getTransactionRef());
        } else {
            payment.setStatus(Payment.PaymentStatus.FAILED);
            notificationService.sendPaymentFailedNotification(request.getUsername(), request.getOrderId());
            log.warn("❌ Payment FAILED for order #{}", request.getOrderId());
        }

        return paymentRepository.save(payment);
    }

    private boolean simulatePayment(Payment.PaymentMethod method) {
        // Simulate: COD always succeeds, BANKING has 95% success rate
        if (method == Payment.PaymentMethod.COD) {
            return true;
        }
        return Math.random() > 0.05; // 95% success for Banking
    }

    public List<Payment> getAllPayments() {
        return paymentRepository.findAll();
    }

    public Payment getPaymentById(Long id) {
        return paymentRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Payment not found: " + id));
    }

    public Payment getPaymentByOrderId(Long orderId) {
        return paymentRepository.findByOrderId(orderId)
                .orElseThrow(() -> new RuntimeException("Payment not found for order: " + orderId));
    }
}
