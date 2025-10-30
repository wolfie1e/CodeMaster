#!/usr/bin/env node

/**
 * Test Python Execution
 * Tests both function-based and class-based Python problems
 */

const { spawn } = require('child_process');
const fs = require('fs').promises;
const path = require('path');

// Test 1: Simple function-based problem (Two Sum)
const testFunctionProblem = async () => {
    console.log('\n🧪 Test 1: Function-Based Problem (Two Sum)\n');
    console.log('═══════════════════════════════════════════════════════\n');

    const userCode = `def twoSum(nums, target):
    num_map = {}
    for i, num in enumerate(nums):
        complement = target - num
        if complement in num_map:
            return [num_map[complement], i]
        num_map[num] = i
    return []`;

    const input = '[2,7,11,15]\n9';
    const expectedOutput = '[0,1]';

    const wrapper = createPythonWrapper(userCode, input);
    
    console.log('📝 User Code:');
    console.log(userCode);
    console.log('\n📥 Input:', input);
    console.log('📤 Expected Output:', expectedOutput);
    console.log('\n🔧 Generated Wrapper:');
    console.log('─'.repeat(55));
    console.log(wrapper);
    console.log('─'.repeat(55));

    const result = await executePython(wrapper);
    
    console.log('\n📊 Execution Result:');
    console.log('   Success:', result.success);
    console.log('   Stdout:', result.stdout);
    console.log('   Stderr:', result.stderr);
    console.log('   Exit Code:', result.exitCode);
    
    if (result.success && result.stdout.trim() === expectedOutput) {
        console.log('\n✅ Test PASSED!\n');
        return true;
    } else {
        console.log('\n❌ Test FAILED!\n');
        return false;
    }
};

// Test 2: Class-based problem (Min Stack)
const testClassProblem = async () => {
    console.log('\n🧪 Test 2: Class-Based Problem (Min Stack)\n');
    console.log('═══════════════════════════════════════════════════════\n');

    const userCode = `class MinStack:
    def __init__(self):
        self.stack = []
        self.min_stack = []
    
    def push(self, val):
        self.stack.append(val)
        if not self.min_stack or val <= self.min_stack[-1]:
            self.min_stack.append(val)
    
    def pop(self):
        if self.stack.pop() == self.min_stack[-1]:
            self.min_stack.pop()
    
    def top(self):
        return self.stack[-1]
    
    def get_min(self):
        return self.min_stack[-1]`;

    const input = '["MinStack","push","push","push","getMin","pop","top","getMin"]\n[[],[-2],[0],[-3],[],[],[],[]]';
    const expectedOutput = '[null,null,null,null,-3,null,0,-2]';

    const wrapper = createPythonClassWrapper(userCode, input);
    
    console.log('📝 User Code:');
    console.log(userCode);
    console.log('\n📥 Input:', input);
    console.log('📤 Expected Output:', expectedOutput);
    console.log('\n🔧 Generated Wrapper:');
    console.log('─'.repeat(55));
    console.log(wrapper);
    console.log('─'.repeat(55));

    const result = await executePython(wrapper);
    
    console.log('\n📊 Execution Result:');
    console.log('   Success:', result.success);
    console.log('   Stdout:', result.stdout);
    console.log('   Stderr:', result.stderr);
    console.log('   Exit Code:', result.exitCode);
    
    if (result.success && result.stdout.trim() === expectedOutput) {
        console.log('\n✅ Test PASSED!\n');
        return true;
    } else {
        console.log('\n❌ Test FAILED!\n');
        return false;
    }
};

// Helper functions (copied from judgeWorker.js)
const createPythonWrapper = (userCode, input) => {
    let wrapper = `import json
import sys

# User's code
${userCode}

# Parse input and call function
try:
    # Parse the input based on common patterns
    input_lines = """${input.replace(/"/g, '\\"')}""".strip().split('\\n')

    # Try to detect function name from user code
    import re
    func_match = re.search(r'def\\s+(\\w+)\\s*\\(', """${userCode.replace(/"/g, '\\"')}""")
    if not func_match:
        print("Error: No function definition found")
        sys.exit(1)

    func_name = func_match.group(1)

    # Common input parsing patterns
    if len(input_lines) == 2:
        # Pattern: array on first line, single value on second line
        try:
            arr = json.loads(input_lines[0])
            val = json.loads(input_lines[1])
            result = globals()[func_name](arr, val)
        except:
            # Try string parsing
            arr = eval(input_lines[0])
            val = int(input_lines[1]) if input_lines[1].isdigit() else input_lines[1]
            result = globals()[func_name](arr, val)
    elif len(input_lines) == 1:
        # Single input
        try:
            arg = json.loads(input_lines[0])
            result = globals()[func_name](arg)
        except:
            arg = eval(input_lines[0])
            result = globals()[func_name](arg)
    else:
        # Multiple arguments
        args = []
        for line in input_lines:
            try:
                args.append(json.loads(line))
            except:
                args.append(eval(line))
        result = globals()[func_name](*args)

    # Output result in compact JSON format (no spaces)
    print(json.dumps(result, separators=(',', ':')))

except Exception as e:
    print(f"Error: {str(e)}")
    import traceback
    traceback.print_exc()
    sys.exit(1)
`;

    return wrapper;
};

const createPythonClassWrapper = (userCode, input) => {
    let wrapper = `import json
import sys

# User's code
${userCode}

# Parse input and execute class methods
try:
    input_lines = """${input.replace(/"/g, '\\"')}""".strip().split('\\n')
    
    # Parse method names and arguments
    methods = json.loads(input_lines[0])
    args_list = json.loads(input_lines[1])
    
    # Extract class name (first method is the constructor)
    class_name = methods[0]
    
    # Check if class exists in user code
    if class_name not in globals():
        print(f"Error: Class '{class_name}' not found in code")
        sys.exit(1)
    
    # Initialize results array
    results = []
    obj = None
    
    # Execute each method
    for i, (method_name, method_args) in enumerate(zip(methods, args_list)):
        if i == 0:
            # Constructor call
            obj = globals()[class_name](*method_args)
            results.append(None)
        else:
            # Convert method name from camelCase to snake_case if needed
            snake_case_method = method_name
            # Check if method exists in camelCase
            if hasattr(obj, method_name):
                method = getattr(obj, method_name)
            # Try snake_case conversion
            elif hasattr(obj, method_name.replace('getMin', 'get_min').replace('getMax', 'get_max')):
                snake_case_method = method_name.replace('getMin', 'get_min').replace('getMax', 'get_max')
                method = getattr(obj, snake_case_method)
            else:
                # Try simple snake_case conversion
                import re
                snake_case_method = re.sub(r'(?<!^)(?=[A-Z])', '_', method_name).lower()
                if hasattr(obj, snake_case_method):
                    method = getattr(obj, snake_case_method)
                else:
                    print(f"Error: Method '{method_name}' not found in class '{class_name}'")
                    sys.exit(1)
            
            # Call method with arguments
            if method_args:
                result = method(*method_args)
            else:
                result = method()
            
            results.append(result)
    
    # Output results in compact JSON format
    print(json.dumps(results, separators=(',', ':')))

except Exception as e:
    print(f"Error: {str(e)}")
    import traceback
    traceback.print_exc()
    sys.exit(1)
`;

    return wrapper;
};

const executePython = (code) => {
    return new Promise(async (resolve) => {
        const tempFile = path.join('/tmp', `test_${Date.now()}.py`);
        
        try {
            await fs.writeFile(tempFile, code);
            
            const process = spawn('python3', [tempFile]);
            
            let stdout = '';
            let stderr = '';
            
            process.stdout.on('data', (data) => {
                stdout += data.toString();
            });
            
            process.stderr.on('data', (data) => {
                stderr += data.toString();
            });
            
            process.on('close', async (code) => {
                try {
                    await fs.unlink(tempFile);
                } catch (e) {}
                
                resolve({
                    success: code === 0,
                    stdout: stdout,
                    stderr: stderr,
                    exitCode: code
                });
            });
        } catch (error) {
            resolve({
                success: false,
                stdout: '',
                stderr: error.message,
                exitCode: -1
            });
        }
    });
};

// Run tests
(async () => {
    console.log('\n🚀 Testing Python Code Execution\n');
    console.log('═══════════════════════════════════════════════════════');
    
    const test1 = await testFunctionProblem();
    const test2 = await testClassProblem();
    
    console.log('═══════════════════════════════════════════════════════');
    console.log('\n📊 Test Summary:');
    console.log(`   Test 1 (Function): ${test1 ? '✅ PASSED' : '❌ FAILED'}`);
    console.log(`   Test 2 (Class): ${test2 ? '✅ PASSED' : '❌ FAILED'}`);
    console.log('\n═══════════════════════════════════════════════════════\n');
    
    process.exit(test1 && test2 ? 0 : 1);
})();

