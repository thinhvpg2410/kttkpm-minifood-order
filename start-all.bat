@echo off
echo ============================================
echo   MiniFood - Khoi dong tat ca Services
echo   Su dung: mvn spring-boot:run
echo ============================================

echo [1/4] Starting User Service (port 8081)...
start "User Service :8081" cmd /k "cd /d %~dp0user-services && mvn spring-boot:run"

timeout /t 5 /nobreak >nul

echo [2/4] Starting Food Service (port 8082)...
start "Food Service :8082" cmd /k "cd /d %~dp0food-services && mvn spring-boot:run"

timeout /t 5 /nobreak >nul

echo [3/4] Starting Order Service (port 8083)...
start "Order Service :8083" cmd /k "cd /d %~dp0order-services && mvn spring-boot:run"

timeout /t 5 /nobreak >nul

echo [4/4] Starting Payment Service (port 8084)...
start "Payment Service :8084" cmd /k "cd /d %~dp0payment-services && mvn spring-boot:run"

timeout /t 8 /nobreak >nul

echo [5/5] Starting Frontend (port 5173)...
start "Frontend :5173" cmd /k "cd /d %~dp0frontend && npm run dev"

echo.
echo ============================================
echo   Tat ca services da duoc khoi dong!
echo.
echo   Frontend:        http://localhost:5173
echo   User Service:    http://localhost:8081
echo   Food Service:    http://localhost:8082
echo   Order Service:   http://localhost:8083
echo   Payment Service: http://localhost:8084
echo ============================================
pause
