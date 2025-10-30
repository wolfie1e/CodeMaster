#!/bin/bash

# Script to rebuild the backend with cache busting
# This ensures all new files (like migrate-reference-solutions.js) are included

echo "🔄 Rebuilding Backend API with Cache Busting"
echo "============================================="
echo ""

# Check if Docker is running
if ! docker info > /dev/null 2>&1; then
    echo "❌ Docker is not running. Please start Docker Desktop and try again."
    exit 1
fi

echo "✅ Docker is running"
echo ""

# Stop the backend-api container
echo "📝 Step 1: Stopping backend-api container..."
docker-compose stop backend-api

if [ $? -ne 0 ]; then
    echo "❌ Failed to stop backend-api"
    exit 1
fi

echo ""

# Remove the backend-api image
echo "📝 Step 2: Removing old backend-api image..."
docker rmi codemaster-copy-backend-api:latest 2>/dev/null || true

echo ""

# Rebuild with cache busting
echo "📝 Step 3: Rebuilding backend-api with cache busting..."
CACHEBUST=$(date +%s) docker-compose build --no-cache backend-api

if [ $? -ne 0 ]; then
    echo "❌ Failed to build backend-api"
    exit 1
fi

echo ""

# Start the backend-api container
echo "📝 Step 4: Starting backend-api container..."
docker-compose up -d backend-api

if [ $? -ne 0 ]; then
    echo "❌ Failed to start backend-api"
    exit 1
fi

echo ""

# Wait for the container to be healthy
echo "📝 Step 5: Waiting for backend-api to be healthy..."
sleep 5

# Verify the migration script is in the container
echo ""
echo "📝 Step 6: Verifying migration script is in container..."
docker-compose exec -T backend-api ls -la scripts/migrate-reference-solutions.js

if [ $? -ne 0 ]; then
    echo "⚠️  Migration script not found in container!"
    echo "Copying it manually..."
    docker cp backend/scripts/migrate-reference-solutions.js codemaster-backend-api:/app/scripts/migrate-reference-solutions.js
    
    if [ $? -eq 0 ]; then
        echo "✅ Migration script copied successfully"
    else
        echo "❌ Failed to copy migration script"
        exit 1
    fi
else
    echo "✅ Migration script found in container"
fi

echo ""
echo "✅ Backend rebuild complete!"
echo ""
echo "🎉 You can now run ./reseed-database.sh to re-seed the database with 53 problems."

