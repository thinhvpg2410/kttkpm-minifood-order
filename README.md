# 🍜 MiniFood — Service-Based Architecture

## 🐳 Docker Deploy (Recommended)

### Chạy local (tất cả trên 1 máy)
```bash
# 1. Build + start tất cả containers
docker compose up -d --build

# Hoặc dùng script
docker-deploy.bat

# 2. Truy cập
# Frontend:  http://localhost:3000
# MariaDB:   localhost:3306
```

### Chạy trên LAN (nhiều máy)
```bash
# Chỉnh FRONTEND_API_HOST trong file .env thành IP máy chạy backend
# Ví dụ nếu backend chạy trên 192.168.1.100:
FRONTEND_API_HOST=192.168.1.100

# Sau đó rebuild và deploy
docker compose up -d --build
```

### Xem logs
```bash
docker compose logs -f                    # all services
docker compose logs -f user-service       # specific service
docker compose ps                         # status
```

### Dừng hệ thống
```bash
docker compose down          # giữ dữ liệu
docker compose down -v       # xóa cả MariaDB data
```

---

## 📦 Containers

| Container | Image | Port | Mô tả |
|-----------|-------|------|-------|
| `minifood-mariadb` | mariadb:11.3 | 3306 | Database (4 DB) |
| `minifood-user-service` | build | 8081 | User + JWT |
| `minifood-food-service` | build | 8082 | Food CRUD |
| `minifood-order-service` | build | 8083 | Order + inter-service call |
| `minifood-payment-service` | build | 8084 | Payment + Notification |
| `minifood-frontend` | build (nginx) | 3000 | React UI |

---

# 🚀 Hướng dẫn triển khai LAN - MiniFood System

## Cấu hình IP cho mỗi máy

Mỗi thành viên chạy service trên máy riêng. Cập nhật IP thật vào 2 chỗ:

### 1. Cập nhật `application.properties` mỗi service

**`order-services/src/main/resources/application.properties`** (máy người 4):
```properties
user.service.url=http://192.168.?.?:8081
food.service.url=http://192.168.?.?:8082
```

**`payment-services/src/main/resources/application.properties`** (máy người 5):
```properties
order.service.url=http://192.168.?.?:8083
```

### 2. Cập nhật `frontend/.env` (máy người 1):
```env
VITE_USER_SERVICE_URL=http://192.168.?.?:8081
VITE_FOOD_SERVICE_URL=http://192.168.?.?:8082
VITE_ORDER_SERVICE_URL=http://192.168.?.?:8083
VITE_PAYMENT_SERVICE_URL=http://192.168.?.?:8084
```

---

## Mô hình triển khai

```
Máy 1 (Frontend)      → http://192.168.x.x:5173
Máy 2 (User Service)  → http://192.168.x.x:8081
Máy 3 (Food Service)  → http://192.168.x.x:8082
Máy 4 (Order Service) → http://192.168.x.x:8083
Máy 5 (Payment Svc)   → http://192.168.x.x:8084
```

---

## Khởi động từng service

```bash
# User Service (port 8081)
cd user-services
mvn spring-boot:run

# Food Service (port 8082)
cd food-services
mvn spring-boot:run

# Order Service (port 8083)
cd order-services
mvn spring-boot:run

# Payment + Notification Service (port 8084)
cd payment-services
mvn spring-boot:run

# Frontend React (port 5173)
cd frontend
npm run dev
```

---

## Kịch bản Test DEMO

1. **Đăng ký / Đăng nhập**: `admin/admin123`, `alice/alice123`, `bob/bob123`
2. **Xem danh sách món**: 10 món đã seed sẵn
3. **Thêm vào giỏ** → **Tạo đơn hàng** (Order Service gọi Food + User Service)
4. **Thanh toán** COD hoặc Banking (Payment Service cập nhật Order status = PAID)
5. **Nhận thông báo**: Console log xuất hiện ngay khi thanh toán thành công

---

## API Endpoints

| Service | Endpoint | Method | Mô tả |
|---------|----------|--------|-------|
| User | `/register` | POST | Đăng ký |
| User | `/login` | POST | Đăng nhập |
| User | `/users` | GET | DS người dùng |
| User | `/users/{id}/validate` | GET | Validate user |
| Food | `/foods` | GET | DS món ăn |
| Food | `/foods` | POST | Thêm món |
| Food | `/foods/{id}` | PUT | Sửa món |
| Food | `/foods/{id}` | DELETE | Xóa món |
| Order | `/orders` | POST | Tạo đơn hàng |
| Order | `/orders` | GET | DS đơn hàng |
| Order | `/orders/user/{id}` | GET | Đơn theo user |
| Order | `/orders/{id}/status` | PUT | Cập nhật status |
| Payment | `/payments` | POST | Thanh toán |
| Payment | `/payments/order/{id}` | GET | Payment by order |

---

## Tài khoản Demo

| Username | Password | Role |
|----------|----------|------|
| admin | admin123 | ADMIN |
| alice | alice123 | USER |
| bob | bob123 | USER |
