#!/bin/bash

# Script to re-seed the database with all 53 problems
# This script will:
# 1. Clear the existing database
# 2. Seed all 53 problems
# 3. Run the migration to create ReferenceSolution documents

echo "🔄 Re-seeding Database with 53 Problems"
echo "========================================"
echo ""

# Check if Docker is running
if ! docker info > /dev/null 2>&1; then
    echo "❌ Docker is not running. Please start Docker Desktop and try again."
    exit 1
fi

echo "✅ Docker is running"
echo ""

# Step 1: Clear the database
echo "📝 Step 1: Clearing existing database..."
docker-compose exec -T backend-api node -e "
const mongoose = require('mongoose');
const Problem = require('./models/Problem');
const ReferenceSolution = require('./models/ReferenceSolution');

mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
}).then(async () => {
  console.log('Connected to MongoDB');
  
  const problemCount = await Problem.countDocuments();
  const refSolCount = await ReferenceSolution.countDocuments();
  
  console.log(\`Deleting \${problemCount} problems...\`);
  await Problem.deleteMany({});
  
  console.log(\`Deleting \${refSolCount} reference solutions...\`);
  await ReferenceSolution.deleteMany({});
  
  console.log('✅ Database cleared');
  process.exit(0);
}).catch(err => {
  console.error('❌ Error:', err.message);
  process.exit(1);
});
"

if [ $? -ne 0 ]; then
    echo "❌ Failed to clear database"
    exit 1
fi

echo ""

# Step 2: Seed all 53 problems
echo "📝 Step 2: Seeding 53 problems..."
docker-compose exec -T backend-api node scripts/seed-all-problems.js

if [ $? -ne 0 ]; then
    echo "❌ Failed to seed problems"
    exit 1
fi

echo ""

# Step 3: Run migration to create ReferenceSolution documents
echo "📝 Step 3: Creating ReferenceSolution documents..."
docker-compose exec -T backend-api node scripts/migrate-reference-solutions.js

if [ $? -ne 0 ]; then
    echo "❌ Failed to run migration"
    exit 1
fi

echo ""
echo "✅ Database re-seeding complete!"
echo ""
echo "📊 Summary:"
docker-compose exec -T backend-api node -e "
const mongoose = require('mongoose');
const Problem = require('./models/Problem');
const ReferenceSolution = require('./models/ReferenceSolution');

mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
}).then(async () => {
  const problemCount = await Problem.countDocuments();
  const refSolCount = await ReferenceSolution.countDocuments();
  const easyCount = await Problem.countDocuments({ difficulty: 'Easy' });
  const mediumCount = await Problem.countDocuments({ difficulty: 'Medium' });
  const hardCount = await Problem.countDocuments({ difficulty: 'Hard' });
  
  console.log('  Total Problems:', problemCount);
  console.log('  Total Reference Solutions:', refSolCount);
  console.log('  Easy:', easyCount);
  console.log('  Medium:', mediumCount);
  console.log('  Hard:', hardCount);
  
  process.exit(0);
}).catch(err => {
  console.error('Error:', err.message);
  process.exit(1);
});
"

echo ""
echo "🎉 All done! You can now test submissions in the frontend."

