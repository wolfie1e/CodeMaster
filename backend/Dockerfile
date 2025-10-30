# Multi-stage build for backend
FROM node:18-alpine AS base

# Install build dependencies
RUN apk add --no-cache \
    python3 \
    py3-pip \
    gcc \
    g++ \
    make \
    curl

# Set working directory
WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm ci --only=production

# Production stage
FROM node:18-alpine

# Install runtime dependencies
RUN apk add --no-cache \
    python3 \
    py3-pip \
    curl \
    bash

# Set working directory
WORKDIR /app

# Copy node_modules from base stage
COPY --from=base /app/node_modules ./node_modules

# Copy package files
COPY package*.json ./

# Build argument to bust cache when needed
ARG CACHEBUST=1

# Copy application code
COPY . .

# Create temp directory for judge worker
RUN mkdir -p /tmp/codemaster-judge

# Make entrypoint script executable
RUN chmod +x docker-entrypoint.sh

# Health check
HEALTHCHECK --interval=10s --timeout=5s --retries=5 \
    CMD curl -f http://localhost:5001/api/health || exit 1

# Set entrypoint
ENTRYPOINT ["./docker-entrypoint.sh"]

# Default command (can be overridden)
CMD ["npm", "start"]