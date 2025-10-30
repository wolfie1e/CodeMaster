# CodeMaster Setup Instructions

## Overview

This document provides instructions for setting up the CodeMaster platform with all 53 problems and complete functionality.

## Prerequisites

- Docker Desktop installed and running
- Terminal/Command Line access

## Quick Start

### 1. Start Docker Desktop

Make sure Docker Desktop is running before proceeding.

### 2. Rebuild Backend (First Time Setup)

Run the rebuild script to ensure all files are included in the Docker image:

```bash
./rebuild-backend.sh
```

This script will:
- Stop the backend-api container
- Remove the old image
- Rebuild with cache busting to include all new files
- Start the backend-api container
- Verify the migration script is included

### 3. Re-seed Database with 53 Problems

Run the re-seed script to populate the database:

```bash
./reseed-database.sh
```

This script will:
- Clear existing problems and reference solutions
- Seed all 53 problems from 5 data files
- Create ReferenceSolution documents for all 53 problems
- Display a summary of the database contents

### 4. Verify Setup

After running the scripts, you should see:
- **53 total problems** in the database
- **53 reference solutions** in the ReferenceSolution collection
- Problems distributed across Easy, Medium, and Hard difficulties

## Problem Data Files

The 53 problems are loaded from these files:

1. `backend/more-problems-data.js` - 10 problems
2. `backend/final-problems-data.js` - 10 problems
3. `backend/extra-problems-data.js` - 9 problems
4. `backend/additional-problems-data.js` - 13 problems
5. `backend/final-eleven-problems-data.js` - 11 problems (NEW)

## Testing Submissions

### Test Case Validation

1. Navigate to http://localhost:5173
2. Select any problem (e.g., "Add Binary")
3. Submit the correct solution
4. Verify:
   - ✅ All test cases pass
   - ✅ Accuracy percentage is calculated (should be ~100% for correct solution)
   - ✅ Code similarity analysis is displayed

### Example: Add Binary

```python
def add_binary(a, b):
    return bin(int(a, 2) + int(b, 2))[2:]
```

Expected results:
- ✅ Tests Passed
- ✅ 100% Accuracy
- ✅ High similarity to reference solution

## Architecture

### Services

1. **MongoDB** - Database for problems, submissions, and reference solutions
2. **RabbitMQ** - Message queue for async job processing
3. **Redis** - Cache for submission results
4. **Backend API** - Node.js/Express REST API
5. **Judge Worker** - Python code execution and evaluation
6. **Frontend** - React/Vite UI

### Key Components

#### Problem Schema
- `title`, `difficulty`, `description`
- `examples`, `constraints`, `tags`
- `testCases` with `expectedOutput` and `isHidden` fields
- `referenceSolutions` array (embedded in Problem document)

#### ReferenceSolution Schema
- Separate collection for code similarity comparison
- Fields: `problemId`, `language`, `solutionCode`, `timeComplexity`, `spaceComplexity`, `algorithmType`
- One reference solution per problem per language

#### Submission Flow
1. User submits code via frontend
2. Backend API creates submission and sends to RabbitMQ
3. Judge Worker receives message and executes code
4. Results compared with expected output (smart JSON normalization)
5. Code similarity calculated using reference solution
6. Results sent back to frontend via Socket.IO

## Troubleshooting

### Docker Not Running

If you see "Cannot connect to the Docker daemon":
1. Open Docker Desktop
2. Wait for it to fully start
3. Run the scripts again

### Migration Script Not Found

If the migration script is not found in the container:
1. Run `./rebuild-backend.sh` to rebuild with cache busting
2. Or manually copy: `docker cp backend/scripts/migrate-reference-solutions.js codemaster-backend-api:/app/scripts/migrate-reference-solutions.js`

### Database Already Seeded

If you see "Database already contains X problems":
1. Run the clear step manually:
   ```bash
   docker-compose exec -T backend-api node -e "
   const mongoose = require('mongoose');
   const Problem = require('./models/Problem');
   const ReferenceSolution = require('./models/ReferenceSolution');
   mongoose.connect(process.env.MONGO_URI).then(async () => {
     await Problem.deleteMany({});
     await ReferenceSolution.deleteMany({});
     console.log('Database cleared');
     process.exit(0);
   });
   "
   ```
2. Then run `./reseed-database.sh` again

### Accuracy Not Calculating

If submissions show "No reference solution found":
1. Verify reference solutions exist:
   ```bash
   docker-compose exec -T backend-api node -e "
   const mongoose = require('mongoose');
   const ReferenceSolution = require('./models/ReferenceSolution');
   mongoose.connect(process.env.MONGO_URI).then(async () => {
     const count = await ReferenceSolution.countDocuments();
     console.log('Reference solutions:', count);
     process.exit(0);
   });
   "
   ```
2. If count is 0, run the migration:
   ```bash
   docker-compose exec -T backend-api node scripts/migrate-reference-solutions.js
   ```

## Manual Commands

### View All Problems

```bash
docker-compose exec -T backend-api node -e "
const mongoose = require('mongoose');
const Problem = require('./models/Problem');
mongoose.connect(process.env.MONGO_URI).then(async () => {
  const problems = await Problem.find().select('title difficulty');
  problems.forEach((p, i) => console.log(\`\${i+1}. \${p.title} (\${p.difficulty})\`));
  process.exit(0);
});
"
```

### Check Database Stats

```bash
docker-compose exec -T backend-api node -e "
const mongoose = require('mongoose');
const Problem = require('./models/Problem');
const ReferenceSolution = require('./models/ReferenceSolution');
mongoose.connect(process.env.MONGO_URI).then(async () => {
  const problemCount = await Problem.countDocuments();
  const refSolCount = await ReferenceSolution.countDocuments();
  const easyCount = await Problem.countDocuments({ difficulty: 'Easy' });
  const mediumCount = await Problem.countDocuments({ difficulty: 'Medium' });
  const hardCount = await Problem.countDocuments({ difficulty: 'Hard' });
  console.log('Problems:', problemCount);
  console.log('Reference Solutions:', refSolCount);
  console.log('Easy:', easyCount, 'Medium:', mediumCount, 'Hard:', hardCount);
  process.exit(0);
});
"
```

### Rebuild Specific Service

```bash
# Rebuild backend-api
CACHEBUST=$(date +%s) docker-compose build --no-cache backend-api
docker-compose restart backend-api

# Rebuild judge-worker
docker-compose build --no-cache judge-worker
docker-compose restart judge-worker
```

## Next Steps

After successful setup:
1. Test various problems to ensure all functionality works
2. Monitor logs: `docker-compose logs -f judge-worker`
3. Check submission results in the frontend
4. Verify accuracy calculations are working correctly

## Support

For issues or questions, check:
- Docker logs: `docker-compose logs [service-name]`
- Backend API logs: `docker-compose logs backend-api`
- Judge Worker logs: `docker-compose logs judge-worker`

