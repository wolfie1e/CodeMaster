# CodeMaster - Quick Start Guide

## 🚀 One-Command Deployment

```bash
docker-compose down -v && docker-compose up -d --build
```

Wait 30-60 seconds for all services to start and database to seed.

## ✅ Verify Everything Works

```bash
./verify-deployment.sh
```

## 🌐 Access the Application

- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:5001
- **RabbitMQ Management**: http://localhost:15672 (guest/guest)

## 📊 What You Should See

### 1. Database Seeding (in logs)
```bash
docker-compose logs backend-api | grep -A 10 "Seeding"
```

Expected output:
```
✅ Successfully seeded 53 problems!
📊 Database now contains 53 problems
```

### 2. Frontend
- Browse to http://localhost:5173
- See 53 problems in the problem list
- Problems categorized by difficulty (Easy/Medium/Hard)

### 3. Submission Results
After submitting a solution, you should see:
- ✅ **Status**: Accepted / Wrong Answer / Error
- ⏱️ **Execution Time**: X ms
- 📝 **Test Cases**: X/Y passed
- 📊 **Accuracy**: X%
- 📋 **Detailed Results**: Pass/Fail for each test case

## 🔧 Common Commands

### View Logs
```bash
# All services
docker-compose logs -f

# Specific service
docker-compose logs -f backend-api
docker-compose logs -f judge-worker
docker-compose logs -f frontend
```

### Check Service Status
```bash
docker-compose ps
```

### Restart Services
```bash
# All services
docker-compose restart

# Specific service
docker-compose restart backend-api
docker-compose restart judge-worker
```

### Stop Everything
```bash
docker-compose down
```

### Complete Reset (including data)
```bash
docker-compose down -v
docker-compose up -d --build
```

## 🐛 Troubleshooting

### Issue: Only 6 problems showing
```bash
# Check if seeding ran
docker-compose logs backend-api | grep "Seeding"

# Manually seed
docker-compose exec backend-api node scripts/seed-all-problems.js

# If that fails, reset database
docker-compose down -v
docker-compose up -d --build
```

### Issue: "Trim error" on submission
```bash
# Restart judge worker
docker-compose restart judge-worker

# Check if fix is applied
docker-compose exec judge-worker grep -A 3 "expectedOutput" judge/judgeWorker.js
```

### Issue: Frontend not loading
```bash
# Check if frontend is running
curl http://localhost:5173

# Check frontend logs
docker-compose logs frontend

# Restart frontend
docker-compose restart frontend
```

### Issue: Submissions not processing
```bash
# Check RabbitMQ
curl http://localhost:15672

# Check judge worker
docker-compose logs judge-worker

# Restart judge worker
docker-compose restart judge-worker
```

## 📝 Testing the Fixes

### Test 1: Verify 53 Problems
1. Open http://localhost:5173
2. Navigate to problems page
3. Count should show 53 problems
4. Filter by difficulty should work

### Test 2: Verify Submission Results
1. Select any problem (e.g., "Two Sum")
2. Write a correct solution:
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
3. Submit
4. Should see:
   - Status: Accepted ✅
   - Execution Time: ~X ms
   - Test Cases: 3/3 passed
   - No "trim error"

### Test 3: Verify Wrong Answer Handling
1. Submit an incorrect solution
2. Should see:
   - Status: Wrong Answer ❌
   - Which test case failed
   - Expected vs Actual output
   - Test Cases: X/Y passed

## 📚 Documentation

- **FIXES_SUMMARY.md** - Detailed explanation of all fixes
- **DEPLOYMENT_FIXES.md** - Complete deployment guide
- **verify-deployment.sh** - Automated verification script

## 🎯 Success Criteria

✅ All 53 problems visible  
✅ Can submit solutions  
✅ Results display correctly  
✅ No "trim error"  
✅ Execution time shown  
✅ Test case counts shown  
✅ All Docker containers healthy  

## 🆘 Need Help?

1. Run verification: `./verify-deployment.sh`
2. Check logs: `docker-compose logs -f`
3. Review DEPLOYMENT_FIXES.md
4. Reset everything: `docker-compose down -v && docker-compose up -d --build`

---

**Ready to code!** 🎉

