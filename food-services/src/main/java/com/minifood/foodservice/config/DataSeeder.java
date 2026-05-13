package com.minifood.foodservice.config;

import com.minifood.foodservice.model.Food;
import com.minifood.foodservice.repository.FoodRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.math.BigDecimal;

@Configuration
@RequiredArgsConstructor
@Slf4j
public class DataSeeder {

    @Bean
    CommandLineRunner seedFoods(FoodRepository foodRepository) {
        return args -> {
            if (foodRepository.count() == 0) {
                foodRepository.save(new Food(null, "Cơm tấm sườn bì chả", "Cơm tấm truyền thống với sườn nướng, bì và chả trứng", new BigDecimal("45000"), "Cơm", "https://images.unsplash.com/photo-1569050467447-ce54b3bbc37d?w=300", true));
                foodRepository.save(new Food(null, "Phở bò tái nạm", "Phở bò Hà Nội truyền thống với thịt bò tái và nạm", new BigDecimal("55000"), "Phở", "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=300", true));
                foodRepository.save(new Food(null, "Bún bò Huế", "Bún bò Huế cay nồng đặc trưng miền Trung", new BigDecimal("50000"), "Bún", "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=300", true));
                foodRepository.save(new Food(null, "Bánh mì thịt", "Bánh mì giòn với thịt nguội, pate và rau sống", new BigDecimal("25000"), "Bánh mì", "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=300", true));
                foodRepository.save(new Food(null, "Gà nướng mật ong", "Gà nướng với sốt mật ong thơm ngon", new BigDecimal("85000"), "Gà", "https://images.unsplash.com/photo-1598103442097-8b74394b95c2?w=300", true));
                foodRepository.save(new Food(null, "Mì Quảng", "Mì Quảng đặc sản Đà Nẵng với tôm thịt", new BigDecimal("45000"), "Mì", "https://images.unsplash.com/photo-1585032226651-759b368d7246?w=300", true));
                foodRepository.save(new Food(null, "Hủ tiếu Nam Vang", "Hủ tiếu với thịt bằm, tôm và gan heo", new BigDecimal("50000"), "Hủ tiếu", "https://images.unsplash.com/photo-1582878826629-29b7ad1cdc43?w=300", true));
                foodRepository.save(new Food(null, "Cà phê sữa đá", "Cà phê phin truyền thống với sữa đặc và đá", new BigDecimal("25000"), "Đồ uống", "https://images.unsplash.com/photo-1559496417-e7f25cb247f3?w=300", true));
                foodRepository.save(new Food(null, "Trà sữa trân châu", "Trà sữa thơm ngon với trân châu đen", new BigDecimal("35000"), "Đồ uống", "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300", true));
                foodRepository.save(new Food(null, "Chả giò chiên", "Chả giò giòn rụm nhân thịt và nấm", new BigDecimal("30000"), "Khai vị", "https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=300", true));

                log.info("✅ Food Service seeded: 10 items");
            }
        };
    }
}
