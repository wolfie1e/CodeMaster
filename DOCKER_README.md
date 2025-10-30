# CodeMaster - Docker Deployment Guide

## Overview

CodeMaster is a competitive programming platform fully containerized with Docker and Docker Compose. All services run in isolated containers with automatic orchestration, health checks, and persistent data storage.

## Prerequisites

- **Docker**: 20.10+ ([Install Docker](https://docs.docker.com/get-docker/))
- **Docker Compose**: 2.0+ ([Install Docker Compose](https://docs.docker.com/compose/install/))
- **System Requirements**:
  - Minimum 4GB RAM
  - 2GB free disk space
  - Ports 5001, 5173, 5672, 15672, 27017, 6379 available

## Quick Start

### 1. Start All Services

```bash
docker-compose up -d
```

This will:
- Build all Docker images (backend, frontend, judge-worker)
- Start 6 services: MongoDB, RabbitMQ, Redis, Backend API, Judge Worker, Frontend
- Initialize MongoDB with 76+ coding problems
- Set up networking and health checks

### 2. Access the Application

- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:5001
- **RabbitMQ Management**: http://localhost:15672 (guest/guest)
- **MongoDB**: localhost:27017 (admin/password)

### 3. Verify All Services Are Running

```bash
docker-compose ps
```

Expected output:
```
NAME                      STATUS
codemaster-backend-api    Up (healthy)
codemaster-frontend       Up
codemaster-judge-worker   Up
codemaster-mongodb        Up (healthy)
codemaster-rabbitmq       Up (healthy)
codemaster-redis          Up (healthy)
```

## Service Architecture

### 1. **MongoDB** (Port 27017)
- NoSQL database storing problems, submissions, and users
- Initialized with 76+ coding problems
- Persistent volume: `mongodb_data`
- Credentials: admin/password

### 2. **RabbitMQ** (Port 5672, Management: 15672)
- Message broker for submission queue
- Judge worker consumes submissions from queue
- Management UI: http://localhost:15672

### 3. **Redis** (Port 6379)
- In-memory cache for session data
- Persistent volume: `redis_data`
- AOF persistence enabled

### 4. **Backend API** (Port 5001)
- Node.js Express server with Socket.IO
- Handles problem retrieval, submission processing
- Real-time updates via WebSocket
- Health check: `/api/health`

### 5. **Judge Worker**
- Processes code submissions from RabbitMQ queue
- Executes Python code in isolated environment
- Supports array, string, and class-based problems
- Connects to backend via Socket.IO for real-time updates

### 6. **Frontend** (Port 5173)
- React + Vite development server
- Hot-reload enabled for development
- Connects to backend API and Socket.IO

## Common Commands

### View Logs

```bash
# All services
docker-compose logs -f

# Specific service
docker-compose logs -f backend-api
docker-compose logs -f judge-worker
docker-compose logs -f frontend
```

### Stop Services

```bash
# Stop all services (keep data)
docker-compose stop

# Stop and remove containers (keep data)
docker-compose down

# Stop and remove everything including volumes
docker-compose down -v
```

### Restart Services

```bash
# Restart all services
docker-compose restart

# Restart specific service
docker-compose restart backend-api
```

### Rebuild Images

```bash
# Rebuild all images
docker-compose up -d --build

# Rebuild specific service
docker-compose up -d --build backend-api
```

## Database Management

### Check Problem Count

```bash
docker-compose exec -T mongodb mongosh -u admin -p password --authenticationDatabase admin codemaster --eval "db.problems.countDocuments()"
```

### Seed Additional Problems

```bash
docker-compose exec -T backend-api node scripts/seed-all-problems.js
```

### Reset Database

```bash
# Remove all data and restart
docker-compose down -v
docker-compose up -d
```

## Testing the System

### 1. Access Frontend

Open http://localhost:5173 in your browser

### 2. View Problems

- Problem list should load with 76+ problems
- Each problem shows: title, difficulty, description, examples, constraints

### 3. Submit Code

Example: "Two Sum" problem
```python
def two_sum(nums, target):
    num_map = {}
    for i, num in enumerate(nums):
        complement = target - num
        if complement in num_map:
            return [num_map[complement], i]
        num_map[num] = i
    return []
```

Expected: Status shows "Accepted", accuracy 100%

### 4. Monitor Real-Time Updates

- Watch submission status update in real-time
- Check browser console for Socket.IO connection confirmation
- Verify no frontend crashes or blank pages

## Troubleshooting

### Frontend Not Loading

```bash
# Check frontend logs
docker-compose logs frontend

# Rebuild frontend
docker-compose up -d --build frontend
```

### Backend API Not Responding

```bash
# Check backend logs
docker-compose logs backend-api

# Verify health check
curl http://localhost:5001/api/health

# Restart backend
docker-compose restart backend-api
```

### Judge Worker Not Processing Submissions

```bash
# Check judge worker logs
docker-compose logs judge-worker

# Verify RabbitMQ connection
docker-compose logs judge-worker | grep -i rabbitmq

# Restart judge worker
docker-compose restart judge-worker
```

### MongoDB Connection Issues

```bash
# Check MongoDB logs
docker-compose logs mongodb

# Verify MongoDB is healthy
docker-compose exec -T mongodb mongosh -u admin -p password --authenticationDatabase admin --eval "db.adminCommand('ping')"
```

### Port Already in Use

If ports are already in use, modify `docker-compose.yml`:
```yaml
ports:
  - "5001:5001"  # Change first number to different port
```

## Environment Variables

Key environment variables (set in docker-compose.yml):

```env
PORT=5001
MONGO_URI=mongodb://admin:password@mongodb:27017/codemaster?authSource=admin
RABBITMQ_URL=amqp://guest:guest@rabbitmq:5672
REDIS_URL=redis://redis:6379
SOCKET_URL=http://backend-api:5001
VITE_API_URL=http://localhost:5001/api
VITE_SOCKET_URL=http://localhost:5001
```

## Performance & Resource Limits

Each service has CPU and memory limits:

- **Backend API**: 2 CPU cores, 1GB RAM
- **Judge Worker**: 2 CPU cores, 2GB RAM
- **Frontend**: 1 CPU core, 512MB RAM

Adjust in `docker-compose.yml` under `deploy.resources` if needed.

## Data Persistence

All data is stored in named volumes:

- `mongodb_data`: MongoDB database files
- `rabbitmq_data`: RabbitMQ configuration and messages
- `redis_data`: Redis persistence files

Volumes are preserved when running `docker-compose down` but removed with `docker-compose down -v`.
4. **Backup**: Configure database backups
5. **Scaling**: Use Docker Swarm or Kubernetes for scaling
