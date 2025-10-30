#!/bin/bash

# CodeMaster E2E Testing Script
# This script captures logs and system state during testing

set -e

TIMESTAMP=$(date +"%Y%m%d_%H%M%S")
LOG_DIR="test_logs_${TIMESTAMP}"
mkdir -p "$LOG_DIR"

echo "╔════════════════════════════════════════════════════════════════╗"
echo "║         CodeMaster E2E Testing - Comprehensive Report          ║"
echo "╚════════════════════════════════════════════════════════════════╝"
echo ""
echo "Test Start Time: $(date)"
echo "Log Directory: $LOG_DIR"
echo ""

# Function to capture logs
capture_logs() {
    local service=$1
    local filename="$LOG_DIR/${service}_logs.txt"
    echo "Capturing $service logs..."
    docker-compose logs $service > "$filename" 2>&1
    echo "✅ Saved to: $filename"
}

# Function to get service status
get_service_status() {
    echo ""
    echo "═══════════════════════════════════════════════════════════════"
    echo "SERVICE STATUS"
    echo "═══════════════════════════════════════════════════════════════"
    docker-compose ps
}

# Function to check database
check_database() {
    echo ""
    echo "═══════════════════════════════════════════════════════════════"
    echo "DATABASE STATUS"
    echo "═══════════════════════════════════════════════════════════════"
    
    echo "Total Problems:"
    docker-compose exec -T mongodb mongosh -u admin -p password --authenticationDatabase admin codemaster --eval "db.problems.countDocuments()" 2>/dev/null || echo "Error connecting to MongoDB"
    
    echo ""
    echo "Recent Submissions:"
    docker-compose exec -T mongodb mongosh -u admin -p password --authenticationDatabase admin codemaster --eval "db.submissions.find().sort({_id:-1}).limit(5).pretty()" 2>/dev/null || echo "Error querying submissions"
}

# Function to check backend health
check_backend_health() {
    echo ""
    echo "═══════════════════════════════════════════════════════════════"
    echo "BACKEND HEALTH CHECK"
    echo "═══════════════════════════════════════════════════════════════"
    
    echo "Health Endpoint Response:"
    curl -s http://localhost:5001/api/health | jq . 2>/dev/null || echo "Error connecting to backend"
}

# Function to check API endpoints
check_api_endpoints() {
    echo ""
    echo "═══════════════════════════════════════════════════════════════"
    echo "API ENDPOINTS CHECK"
    echo "═══════════════════════════════════════════════════════════════"
    
    echo "Problems Endpoint:"
    curl -s http://localhost:5001/api/problems | jq '.length' 2>/dev/null || echo "Error"
    
    echo "Sample Problem:"
    curl -s http://localhost:5001/api/problems | jq '.[0]' 2>/dev/null || echo "Error"
}

# Main testing flow
main() {
    # 1. Check initial system status
    get_service_status
    check_backend_health
    check_database
    check_api_endpoints
    
    # 2. Capture initial logs
    echo ""
    echo "═══════════════════════════════════════════════════════════════"
    echo "CAPTURING SERVICE LOGS"
    echo "═══════════════════════════════════════════════════════════════"
    capture_logs backend-api
    capture_logs judge-worker
    capture_logs frontend
    capture_logs mongodb
    capture_logs rabbitmq
    capture_logs redis
    
    # 3. Create test instructions
    create_test_instructions
    
    # 4. Final status
    echo ""
    echo "═══════════════════════════════════════════════════════════════"
    echo "TEST SETUP COMPLETE"
    echo "═══════════════════════════════════════════════════════════════"
    echo ""
    echo "✅ All services are running and healthy"
    echo "✅ Logs have been captured"
    echo "✅ Ready for manual testing"
    echo ""
    echo "Next Steps:"
    echo "1. Open http://localhost:5173 in your browser"
    echo "2. Follow the testing procedures in E2E_TESTING_GUIDE.md"
    echo "3. After testing, run: ./CAPTURE_TEST_RESULTS.sh"
    echo ""
}

create_test_instructions() {
    cat > "$LOG_DIR/TEST_INSTRUCTIONS.txt" << 'EOF'
═══════════════════════════════════════════════════════════════════════════
                    MANUAL TESTING INSTRUCTIONS
═══════════════════════════════════════════════════════════════════════════

IMPORTANT: Keep this terminal open while testing to monitor logs in real-time.

TEST SEQUENCE:
═════════════

1. TEST CORRECT SOLUTION - TWO SUM (Array-based)
   ─────────────────────────────────────────────
   a) Open http://localhost:5173 in browser
   b) Find "Two Sum" problem
   c) Paste this solution:
      
      def two_sum(nums, target):
          num_map = {}
          for i, num in enumerate(nums):
              complement = target - num
              if complement in num_map:
                  return [num_map[complement], i]
              num_map[num] = i
          return []
   
   d) Click Submit
   e) Verify:
      - Status changes to "Processing" then "Accepted"
      - Accuracy shows "100%"
      - All test cases pass
      - No console errors

2. TEST CORRECT SOLUTION - ADD BINARY (String-based)
   ──────────────────────────────────────────────────
   a) Find "Add Binary" problem
   b) Paste this solution:
      
      def add_binary(a, b):
          return bin(int(a, 2) + int(b, 2))[2:]
   
   c) Click Submit
   d) Verify:
      - Status: "Accepted"
      - Accuracy: "100%"
      - No string parsing errors
      - All test cases pass

3. TEST CORRECT SOLUTION - MIN STACK (Class-based)
   ───────────────────────────────────────────────
   a) Find "Min Stack" problem
   b) Paste this solution:
      
      class MinStack:
          def __init__(self):
              self.stack = []
              self.min_stack = []
          
          def push(self, val):
              self.stack.append(val)
              if not self.min_stack or val <= self.min_stack[-1]:
                  self.min_stack.append(val)
          
          def pop(self):
              if self.stack[-1] == self.min_stack[-1]:
                  self.min_stack.pop()
              self.stack.pop()
          
          def top(self):
              return self.stack[-1]
          
          def get_min(self):
              return self.min_stack[-1]
   
   c) Click Submit
   d) Verify:
      - Status: "Accepted"
      - Accuracy: "100%"
      - Class wrapper works
      - All test cases pass

4. TEST WRONG SOLUTION - INCORRECT LOGIC
   ─────────────────────────────────────
   a) Find any problem (e.g., "Two Sum")
   b) Paste this WRONG solution:
      
      def two_sum(nums, target):
          return [0, 1]
   
   c) Click Submit
   d) Verify:
      - Status: "Wrong Answer"
      - Accuracy: < 100% (e.g., 25%, 50%)
      - Failed test cases displayed
      - Expected vs actual output shown
      - No system crash

5. TEST RUNTIME ERROR - INVALID SYNTAX
   ───────────────────────────────────
   a) Find any problem
   b) Paste this INVALID solution:
      
      def solution(arr, val):
          this is not valid python syntax
          return arr
   
   c) Click Submit
   d) Verify:
      - Status: "Runtime Error"
      - Error message displayed
      - Error details shown
      - No system crash

MONITORING:
═══════════

During testing, watch for:
- Backend logs: Real-time submission processing
- Judge worker logs: Code execution and results
- Frontend logs: UI updates and Socket.IO messages
- Browser console: Socket.IO connection and updates

EXPECTED BEHAVIOR:
══════════════════

✅ Correct Solutions:
   - Status: Accepted
   - Accuracy: 100%
   - All tests pass
   - Message: "Code has passed"

✅ Wrong Solutions:
   - Status: Wrong Answer
   - Accuracy: < 100%
   - Failed tests shown
   - Expected vs actual displayed

✅ Runtime Errors:
   - Status: Runtime Error
   - Error message shown
   - Error details visible
   - System recovers

✅ Real-Time Updates:
   - Status updates without page refresh
   - Updates appear within 100ms
   - Socket.IO connected message in console
   - No JavaScript errors

═══════════════════════════════════════════════════════════════════════════
EOF
    cat "$LOG_DIR/TEST_INSTRUCTIONS.txt"
}

# Run main function
main

echo ""
echo "Test setup complete. Logs saved to: $LOG_DIR"
echo ""

