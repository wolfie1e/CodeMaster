#!/bin/bash
set -e

echo "🚀 Starting CodeMaster Backend..."

# Wait for MongoDB to be ready
echo "⏳ Waiting for MongoDB to be ready..."
until node -e "
const mongoose = require('mongoose');
mongoose.connect(process.env.MONGO_URI || 'mongodb://admin:password@mongodb:27017/codemaster?authSource=admin', {
    useNewUrlParser: true,
    useUnifiedTopology: true,
    serverSelectionTimeoutMS: 5000
})
.then(() => {
    console.log('MongoDB is ready!');
    process.exit(0);
})
.catch((err) => {
    console.log('MongoDB not ready yet:', err.message);
    process.exit(1);
});
" 2>/dev/null; do
    echo "MongoDB is unavailable - sleeping"
    sleep 2
done

echo "✅ MongoDB is ready!"

# Seed the database with all problems
echo "🌱 Seeding database with all problems..."
node scripts/seed-all-problems.js || echo "⚠️  Seeding failed or already seeded"

# Start the application
echo "🎯 Starting application..."
exec "$@"

