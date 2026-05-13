@echo off
echo ============================================
echo   MiniFood - Docker Deploy
echo ============================================
echo.
echo Buoc 1: Build tat ca images...
docker compose build --no-cache
echo.
echo Buoc 2: Khoi dong tat ca containers...
docker compose up -d
echo.
echo ============================================
echo   He thong da khoi dong!
echo.
echo   Frontend:        http://localhost:3000
echo   User Service:    http://localhost:8081
echo   Food Service:    http://localhost:8082
echo   Order Service:   http://localhost:8083
echo   Payment Service: http://localhost:8084
echo   MariaDB:         localhost:3306
echo.
echo   Xem logs: docker compose logs -f
echo   Dung:     docker compose down
echo ============================================
pause
