# ---- Build Stage ----
FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci

COPY . .

# Build-time API URLs passed via docker-compose build args
ARG VITE_USER_SERVICE_URL=http://localhost:8081
ARG VITE_FOOD_SERVICE_URL=http://localhost:8082
ARG VITE_ORDER_SERVICE_URL=http://localhost:8083
ARG VITE_PAYMENT_SERVICE_URL=http://localhost:8084

ENV VITE_USER_SERVICE_URL=$VITE_USER_SERVICE_URL
ENV VITE_FOOD_SERVICE_URL=$VITE_FOOD_SERVICE_URL
ENV VITE_ORDER_SERVICE_URL=$VITE_ORDER_SERVICE_URL
ENV VITE_PAYMENT_SERVICE_URL=$VITE_PAYMENT_SERVICE_URL

RUN npm run build

# ---- Runtime Stage ----
FROM nginx:alpine
COPY --from=builder /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
