package com.minifood.userservice.config;

import com.minifood.userservice.model.User;
import com.minifood.userservice.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
@RequiredArgsConstructor
@Slf4j
public class DataSeeder {

    @Bean
    CommandLineRunner seedUsers(UserRepository userRepository) {
        return args -> {
            if (userRepository.count() == 0) {
                User admin = new User(null, "admin", "admin123", "admin@minifood.com", User.Role.ADMIN);
                User user1 = new User(null, "alice", "alice123", "alice@minifood.com", User.Role.USER);
                User user2 = new User(null, "bob", "bob123", "bob@minifood.com", User.Role.USER);

                userRepository.save(admin);
                userRepository.save(user1);
                userRepository.save(user2);

                log.info("✅ User Service seeded: admin / alice / bob");
            }
        };
    }
}
