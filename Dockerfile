# ==========================================
# Stage 1: Build the Vite + React Application
# ==========================================
FROM node:20-alpine AS builder

WORKDIR /app

# Copy dependency definition files
COPY package.json package-lock.json ./

# Install dependencies cleanly
RUN npm ci

# Copy full application source code
COPY . .

# Build the production static assets
RUN npm run build

# ==========================================
# Stage 2: Production Server with Nginx
# ==========================================
FROM nginx:alpine AS runner

# Remove default Nginx placeholder page
RUN rm -rf /usr/share/nginx/html/*

# Copy custom Nginx configuration
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Copy build artifacts from builder stage
COPY --from=builder /app/dist /usr/share/nginx/html

# Expose port 80
EXPOSE 80

# Start Nginx in foreground
CMD ["nginx", "-g", "daemon off;"]
