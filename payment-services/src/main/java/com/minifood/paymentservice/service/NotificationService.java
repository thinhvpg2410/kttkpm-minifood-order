package com.minifood.paymentservice.service;

import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

@Service
@Slf4j
public class NotificationService {

    public void sendOrderSuccessNotification(String username, Long orderId, String paymentMethod) {
        String message = String.format(
                "🔔 [NOTIFICATION] User '%s' đã đặt đơn #%d thành công! Phương thức thanh toán: %s",
                username, orderId, paymentMethod
        );
        log.info(message);
        System.out.println("========================================");
        System.out.println(message);
        System.out.println("========================================");
    }

    public void sendPaymentFailedNotification(String username, Long orderId) {
        String message = String.format(
                "⚠️ [NOTIFICATION] Thanh toán đơn #%d của user '%s' thất bại!",
                orderId, username
        );
        log.warn(message);
        System.out.println(message);
    }
}
