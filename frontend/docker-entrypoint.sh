#!/bin/sh
# Replace __ENV_VAR__ placeholders baked into the JS bundle at runtime
# This lets docker-compose pass real IPs without rebuilding

BUNDLE=$(find /usr/share/nginx/html/assets -name "*.js" | head -1)

sed -i \
  -e "s|__USER_SERVICE_URL__|${USER_SERVICE_URL:-http://localhost:8081}|g" \
  -e "s|__FOOD_SERVICE_URL__|${FOOD_SERVICE_URL:-http://localhost:8082}|g" \
  -e "s|__ORDER_SERVICE_URL__|${ORDER_SERVICE_URL:-http://localhost:8083}|g" \
  -e "s|__PAYMENT_SERVICE_URL__|${PAYMENT_SERVICE_URL:-http://localhost:8084}|g" \
  "$BUNDLE" 2>/dev/null || true

nginx -g "daemon off;"
