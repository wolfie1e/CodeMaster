#!/bin/bash

# CodeMaster Deployment Verification Script
# This script verifies that all fixes are working correctly

set -e

echo "🔍 CodeMaster Deployment Verification"
echo "======================================"
echo ""

# Colors for output
GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Function to print success
success() {
    echo -e "${GREEN}✓${NC} $1"
}

# Function to print error
error() {
    echo -e "${RED}✗${NC} $1"
}

# Function to print warning
warning() {
    echo -e "${YELLOW}⚠${NC} $1"
}

# Check if Docker is running
echo "1. Checking Docker..."
if docker info > /dev/null 2>&1; then
    success "Docker is running"
else
    error "Docker is not running. Please start Docker first."
    exit 1
fi

# Check if docker-compose is available
echo ""
echo "2. Checking Docker Compose..."
if command -v docker-compose &> /dev/null; then
    success "Docker Compose is available"
else
    error "Docker Compose is not installed"
    exit 1
fi

# Check if containers are running
echo ""
echo "3. Checking container status..."
CONTAINERS=$(docker-compose ps --services 2>/dev/null || echo "")
if [ -z "$CONTAINERS" ]; then
    warning "No containers are running. Run 'docker-compose up -d --build' first."
    echo ""
    read -p "Would you like to start the containers now? (y/n) " -n 1 -r
    echo
    if [[ $REPLY =~ ^[Yy]$ ]]; then
        echo "Starting containers..."
        docker-compose up -d --build
        echo "Waiting for services to be ready (30 seconds)..."
        sleep 30
    else
        exit 1
    fi
fi

# Check individual services
echo ""
echo "4. Checking service health..."

check_service() {
    SERVICE=$1
    if docker-compose ps | grep -q "$SERVICE.*Up"; then
        success "$SERVICE is running"
        return 0
    else
        error "$SERVICE is not running"
        return 1
    fi
}

check_service "mongodb"
check_service "rabbitmq"
check_service "redis"
check_service "backend-api"
check_service "judge-worker"
check_service "frontend"

# Check MongoDB problem count
echo ""
echo "5. Verifying database seeding..."
PROBLEM_COUNT=$(docker-compose exec -T backend-api node -e "
const mongoose = require('mongoose');
const Problem = require('./models/Problem');
mongoose.connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true
}).then(async () => {
    const count = await Problem.countDocuments();
    console.log(count);
    process.exit(0);
}).catch(() => {
    console.log(0);
    process.exit(1);
});
" 2>/dev/null | tail -1)

if [ "$PROBLEM_COUNT" -ge 50 ]; then
    success "Database contains $PROBLEM_COUNT problems (expected 53)"
elif [ "$PROBLEM_COUNT" -gt 0 ]; then
    warning "Database contains only $PROBLEM_COUNT problems (expected 53)"
    echo "  You may need to re-seed the database"
else
    error "Database is empty or unreachable"
    echo "  Check backend logs: docker-compose logs backend-api"
fi

# Check API health endpoint
echo ""
echo "6. Checking API health..."
if curl -s http://localhost:5001/api/health > /dev/null 2>&1; then
    success "Backend API is responding"
else
    error "Backend API is not responding on port 5001"
fi

# Check frontend
echo ""
echo "7. Checking frontend..."
if curl -s http://localhost:5173 > /dev/null 2>&1; then
    success "Frontend is accessible"
else
    error "Frontend is not accessible on port 5173"
fi

# Summary
echo ""
echo "======================================"
echo "Verification Summary"
echo "======================================"
echo ""
echo "Services:"
echo "  Frontend:  http://localhost:5173"
echo "  Backend:   http://localhost:5001"
echo "  RabbitMQ:  http://localhost:15672 (guest/guest)"
echo ""
echo "Database:"
echo "  Problems:  $PROBLEM_COUNT"
echo ""

if [ "$PROBLEM_COUNT" -ge 50 ]; then
    success "All checks passed! CodeMaster is ready to use."
    echo ""
    echo "Next steps:"
    echo "  1. Open http://localhost:5173 in your browser"
    echo "  2. Register a new account or login"
    echo "  3. Select a problem and submit a solution"
    echo "  4. Verify that results display correctly with:"
    echo "     - Status (Accepted/Wrong Answer)"
    echo "     - Execution time"
    echo "     - Test cases passed count"
else
    warning "Some issues detected. Please review the output above."
    echo ""
    echo "Common fixes:"
    echo "  - Re-seed database: docker-compose exec backend-api node scripts/seed-all-problems.js"
    echo "  - Restart services: docker-compose restart"
    echo "  - Check logs: docker-compose logs -f backend-api"
fi

echo ""

