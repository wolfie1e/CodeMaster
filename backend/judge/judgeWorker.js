const amqp = require('amqplib');
const mongoose = require('mongoose');
const redis = require('redis');
const dotenv = require('dotenv');
const { exec, spawn } = require('child_process');
const fs = require('fs').promises;
const path = require('path');
const crypto = require('crypto');
const util = require('util');
const io = require('socket.io-client');

dotenv.config();

const Submission = require('../models/Submission');
const Problem = require('../models/Problem');
const ReferenceSolution = require('../models/ReferenceSolution');
// const SimilarityAnalyzer = require('../services/similarityAnalyzer');
// const CodeComparison = require('../services/codeComparison');

const execPromise = util.promisify(exec);

// Initialize similarity analyzer and code comparison (disabled)
// const similarityAnalyzer = new SimilarityAnalyzer();
// const codeComparison = new CodeComparison();

// Redis client for caching
const redisClient = redis.createClient({
    url: process.env.REDIS_URL || 'redis://localhost:6379'
});

redisClient.on('error', (err) => console.log('Redis Client Error', err));
redisClient.connect();

// Socket.IO client for real-time updates
const socketUrl = process.env.SOCKET_URL || 'http://api_gateway:5000';
console.log('Judge Worker: Connecting to Socket.IO at:', socketUrl);
const socketClient = io(socketUrl);

socketClient.on('connect', () => {
    console.log('Judge Worker: Socket.IO connected:', socketClient.id);
});

socketClient.on('disconnect', () => {
    console.log('Judge Worker: Socket.IO disconnected');
});

socketClient.on('connect_error', (error) => {
    console.error('Judge Worker: Socket.IO connection error:', error.message);
});

// Helper function to emit to specific submission room
const emitToSubmissionRoom = (submissionId, eventData) => {
    console.log(`Judge Worker: Emitting to submission-${submissionId}:`, eventData.status);
    // Emit to the specific submission room
    socketClient.emit('submission-room-update', {
        room: `submission-${submissionId}`,
        ...eventData
    });
};

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
})
.then(() => console.log('Judge Worker: MongoDB connected'))
.catch(err => console.error('Judge Worker: MongoDB connection error:', err));

// Language configurations
const LANGUAGE_CONFIG = {
    python: {
        dockerfile: 'python.Dockerfile',
        extension: 'py',
        timeout: 5000
    },
    java: {
        dockerfile: 'java.Dockerfile',
        extension: 'java',
        timeout: 10000
    },
    cpp: {
        dockerfile: 'cpp.Dockerfile',
        extension: 'cpp',
        timeout: 5000
    },
    c: {
        dockerfile: 'c.Dockerfile',
        extension: 'c',
        timeout: 5000
    }
};

// Create temp directory for code execution
const os = require('os');
const TEMP_DIR = path.join(os.tmpdir(), 'codemaster-judge');

// Ensure temp directory exists
const ensureTempDir = async () => {
    try {
        await fs.mkdir(TEMP_DIR, { recursive: true });
        console.log('Judge Worker: Temp directory ready');
    } catch (error) {
        console.error('Failed to create temp directory:', error);
    }
};

// Direct code execution without Docker
const executeCodeDirectly = async (language, code, input, timeout = 5000) => {
    const config = LANGUAGE_CONFIG[language];
    if (!config) {
        throw new Error(`Unsupported language: ${language}`);
    }

    const sessionId = `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    const sessionDir = path.join(TEMP_DIR, sessionId);

    try {
        // Create session directory
        await fs.mkdir(sessionDir, { recursive: true });

        let result;

        switch (language) {
            case 'python':
                result = await executePython(code, input, sessionDir, timeout);
                break;
            case 'java':
                result = await executeJava(code, input, sessionDir, timeout);
                break;
            case 'cpp':
                result = await executeCpp(code, input, sessionDir, timeout);
                break;
            case 'c':
                result = await executeC(code, input, sessionDir, timeout);
                break;
            default:
                throw new Error(`Unsupported language: ${language}`);
        }

        return result;
    } finally {
        // Cleanup session directory
        try {
            await fs.rmdir(sessionDir, { recursive: true });
        } catch (error) {
            console.warn(`Failed to cleanup session directory: ${error.message}`);
        }
    }
};

// Python execution with function wrapper
const executePython = async (code, input, sessionDir, timeout) => {
    const filePath = path.join(sessionDir, 'solution.py');

    // Create wrapper code that parses input and calls the user's function
    const wrappedCode = createPythonWrapper(code, input);
    await fs.writeFile(filePath, wrappedCode);

    return executeWithTimeout(['python3', filePath], '', timeout);
};

// Java execution
const executeJava = async (code, input, sessionDir, timeout) => {
    const filePath = path.join(sessionDir, 'Solution.java');
    await fs.writeFile(filePath, code);

    try {
        // Compile
        await executeWithTimeout(['javac', filePath], '', 10000);

        // Run
        return executeWithTimeout(['java', '-cp', sessionDir, 'Solution'], input, timeout);
    } catch (error) {
        if (error.message.includes('javac')) {
            return {
                success: false,
                error: 'Compilation Error',
                stderr: error.message,
                stdout: ''
            };
        }
        throw error;
    }
};

// C++ execution
const executeCpp = async (code, input, sessionDir, timeout) => {
    const sourceFile = path.join(sessionDir, 'solution.cpp');
    const execFile = path.join(sessionDir, 'solution');
    await fs.writeFile(sourceFile, code);

    try {
        // Compile
        await executeWithTimeout(['g++', '-o', execFile, sourceFile], '', 10000);

        // Run
        return executeWithTimeout([execFile], input, timeout);
    } catch (error) {
        if (error.message.includes('g++')) {
            return {
                success: false,
                error: 'Compilation Error',
                stderr: error.message,
                stdout: ''
            };
        }
        throw error;
    }
};

// C execution
const executeC = async (code, input, sessionDir, timeout) => {
    const sourceFile = path.join(sessionDir, 'solution.c');
    const execFile = path.join(sessionDir, 'solution');
    await fs.writeFile(sourceFile, code);

    try {
        // Compile
        await executeWithTimeout(['gcc', '-o', execFile, sourceFile], '', 10000);

        // Run
        return executeWithTimeout([execFile], input, timeout);
    } catch (error) {
        if (error.message.includes('gcc')) {
            return {
                success: false,
                error: 'Compilation Error',
                stderr: error.message,
                stdout: ''
            };
        }
        throw error;
    }
};

// Execute command with timeout
const executeWithTimeout = (command, input, timeout) => {
    return new Promise((resolve, reject) => {
        const process = spawn(command[0], command.slice(1));

        let stdout = '';
        let stderr = '';
        let isTimedOut = false;

        // Set timeout
        const timer = setTimeout(() => {
            isTimedOut = true;
            process.kill('SIGKILL');
            reject(new Error('Time Limit Exceeded'));
        }, timeout);

        // Handle stdout
        process.stdout.on('data', (data) => {
            stdout += data.toString();
        });

        // Handle stderr
        process.stderr.on('data', (data) => {
            stderr += data.toString();
        });

        // Handle process exit
        process.on('close', (code) => {
            clearTimeout(timer);

            if (isTimedOut) return;

            if (code === 0) {
                resolve({
                    success: true,
                    stdout: stdout,
                    stderr: stderr,
                    exitCode: code
                });
            } else {
                resolve({
                    success: false,
                    error: code === 124 ? 'Time Limit Exceeded' : 'Runtime Error',
                    stdout: stdout,
                    stderr: stderr,
                    exitCode: code
                });
            }
        });

        // Handle process error
        process.on('error', (error) => {
            clearTimeout(timer);
            if (!isTimedOut) {
                reject(error);
            }
        });

        // Send input to process
        if (input) {
            process.stdin.write(input);
        }
        process.stdin.end();
    });
};

// Function wrapper generators
const createPythonWrapper = (userCode, input) => {
    const lines = input.trim().split('\n');

    // Check if this is a class-based problem (LeetCode style)
    // Format: ["ClassName","method1","method2",...]\n[[],[arg1],[arg2],...]
    if (lines.length === 2 && lines[0].startsWith('["') && lines[1].startsWith('[[')) {
        return createPythonClassWrapper(userCode, input);
    }

    // Regular function-based problem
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
            # First try JSON parsing
            arr = json.loads(input_lines[0])
            val = json.loads(input_lines[1])
            result = globals()[func_name](arr, val)
        except:
            # Try string parsing - keep as strings if not JSON
            try:
                arr = eval(input_lines[0])
                val = int(input_lines[1]) if input_lines[1].isdigit() else input_lines[1]
                result = globals()[func_name](arr, val)
            except:
                # If all else fails, treat both as strings
                arr = input_lines[0]
                val = input_lines[1]
                result = globals()[func_name](arr, val)
    elif len(input_lines) == 1:
        # Single input
        try:
            arg = json.loads(input_lines[0])
            result = globals()[func_name](arg)
        except:
            try:
                arg = eval(input_lines[0])
                result = globals()[func_name](arg)
            except:
                # If all else fails, treat as string
                arg = input_lines[0]
                result = globals()[func_name](arg)
    else:
        # Multiple arguments
        args = []
        for line in input_lines:
            try:
                args.append(json.loads(line))
            except:
                try:
                    args.append(eval(line))
                except:
                    # If all else fails, treat as string
                    args.append(line)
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

// Class-based problem wrapper (LeetCode style)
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

// Initialize temp directory on startup
ensureTempDir();

// Enhanced judging function with caching and real-time updates
const judgeCode = async (submissionId, problemId, language, code) => {
    try {
        // Emit processing started
        emitToSubmissionRoom(submissionId, {
            submissionId,
            status: 'Processing',
            message: 'Code compilation and execution started'
        });

        // Check cache first
        const cacheKey = `problem:${problemId}:${crypto.createHash('md5').update(code + language).digest('hex')}`;
        const cachedResult = await redisClient.get(cacheKey);

        if (cachedResult) {
            const result = JSON.parse(cachedResult);

            // Similarity analysis disabled for cached results
            const similarityResult = { similarityScore: undefined, similarityBreakdown: undefined, codeAnalysis: undefined };

            // Calculate accuracy percentage for cached results
            let accuracyPercentage = 0;
            try {
                const referenceSolution = await ReferenceSolution.findOne({ problemId, language });
                if (referenceSolution) {
                    const comparisonResult = codeComparison.getDetailedComparison(
                        code,
                        referenceSolution.solutionCode,
                        language
                    );
                    accuracyPercentage = comparisonResult.accuracyPercentage;
                }
            } catch (error) {
                console.error('Error calculating accuracy for cached result:', error);
            }

            // Add only accuracy to cached result (similarity disabled)
            const enhancedResult = {
                ...result,
                accuracyPercentage: accuracyPercentage
            };

            await Submission.findByIdAndUpdate(submissionId, enhancedResult);

            // Emit enhanced cached result
            emitToSubmissionRoom(submissionId, {
                submissionId,
                status: result.status,
                message: 'Result served from cache',
                result: enhancedResult
            });

            console.log(`Submission ${submissionId} served from cache: ${result.status} (accuracy: ${accuracyPercentage}%)`);
            return;
        }

        const problem = await Problem.findById(problemId);
        if (!problem) {
            console.error(`Problem with ID ${problemId} not found.`);
            return;
        }

        const testCases = problem.testCases;
        let isAccepted = true;
        let totalTime = 0;
        let failedTestCase = null;
        let testResults = [];

        console.log(`Judging submission ${submissionId} for problem ${problemId} in ${language}`);

        // Emit test execution started
        emitToSubmissionRoom(submissionId, {
            submissionId,
            status: 'Processing',
            message: `Running ${testCases.length} test cases...`,
            progress: { current: 0, total: testCases.length }
        });

        for (let i = 0; i < testCases.length; i++) {
            const testCase = testCases[i];
            const startTime = Date.now();

            // Emit current test case progress
            emitToSubmissionRoom(submissionId, {
                submissionId,
                status: 'Processing',
                message: `Running test case ${i + 1}/${testCases.length}`,
                progress: { current: i + 1, total: testCases.length }
            });

            try {
                const result = await executeCodeDirectly(language, code, testCase.input, LANGUAGE_CONFIG[language].timeout);
                const executionTime = Date.now() - startTime;
                totalTime += executionTime;

                if (!result.success) {
                    // Handle compilation or runtime errors
                    console.error(`❌ Execution failed for submission ${submissionId}:`);
                    console.error(`   Error: ${result.error}`);
                    console.error(`   Stderr: ${result.stderr}`);
                    console.error(`   Stdout: ${result.stdout}`);
                    console.error(`   Test case input: ${testCase.input}`);

                    const finalResult = {
                        status: result.error,
                        output: result.stderr || result.error,
                        executionTime: totalTime,
                        testResults: testResults
                    };

                    await Submission.findByIdAndUpdate(submissionId, finalResult);
                    await redisClient.setEx(cacheKey, 300, JSON.stringify(finalResult));

                    // Emit error result
                    emitToSubmissionRoom(submissionId, {
                        submissionId,
                        status: result.error,
                        message: result.stderr || result.error,
                        result: finalResult
                    });

                    console.log(`Submission ${submissionId} failed: ${result.error}`);
                    return;
                }

                // Handle both 'output' and 'expectedOutput' field names
                const userOutput = (result.stdout || '').trim();
                const expectedOutput = (testCase.output || testCase.expectedOutput || '').trim();

                // Normalize outputs for comparison (handle JSON encoding differences)
                const normalizeOutput = (output) => {
                    if (!output) return '';

                    try {
                        // Try to parse as JSON
                        const parsed = JSON.parse(output);
                        // Re-stringify for consistent formatting
                        return JSON.stringify(parsed);
                    } catch {
                        // If not valid JSON, return as-is
                        return output;
                    }
                };

                // Smart comparison: try multiple normalization strategies
                let passed = false;
                const normalizedUserOutput = normalizeOutput(userOutput);
                const normalizedExpectedOutput = normalizeOutput(expectedOutput);

                // Strategy 1: Direct comparison
                if (userOutput === expectedOutput) {
                    passed = true;
                }
                // Strategy 2: Normalized JSON comparison
                else if (normalizedUserOutput === normalizedExpectedOutput) {
                    passed = true;
                }
                // Strategy 3: If user output is JSON-encoded string, try comparing the parsed value
                else {
                    try {
                        const userParsed = JSON.parse(userOutput);
                        // If user output is a string, compare it directly with expected
                        if (typeof userParsed === 'string' && userParsed === expectedOutput) {
                            passed = true;
                        }
                        // If expected is also JSON, compare parsed values
                        else {
                            try {
                                const expectedParsed = JSON.parse(expectedOutput);
                                if (JSON.stringify(userParsed) === JSON.stringify(expectedParsed)) {
                                    passed = true;
                                }
                            } catch {
                                // Expected is not JSON, already handled above
                            }
                        }
                    } catch {
                        // User output is not JSON, already handled above
                    }
                }

                // Handle both 'hidden' and 'isHidden' field names
                const isHidden = testCase.hidden || testCase.isHidden || false;

                testResults.push({
                    testCase: i + 1,
                    passed,
                    input: isHidden ? '[Hidden]' : testCase.input,
                    expected: isHidden ? '[Hidden]' : expectedOutput,
                    actual: isHidden && !passed ? '[Hidden]' : userOutput,
                    executionTime
                });

                // Emit test case result
                emitToSubmissionRoom(submissionId, {
                    submissionId,
                    status: 'Processing',
                    message: `Test case ${i + 1}: ${passed ? 'PASSED' : 'FAILED'}`,
                    testCaseResult: {
                        testCase: i + 1,
                        passed,
                        executionTime
                    }
                });

                if (!passed) {
                    isAccepted = false;
                    failedTestCase = i + 1;
                    break;
                }

            } catch (error) {
                console.error(`Error executing test case ${i + 1}:`, error);
                const finalResult = {
                    status: 'Runtime Error',
                    output: error.message,
                    executionTime: totalTime,
                    testResults: testResults
                };

                await Submission.findByIdAndUpdate(submissionId, finalResult);

                // Emit error
                emitToSubmissionRoom(submissionId, {
                    submissionId,
                    status: 'Runtime Error',
                    message: error.message,
                    result: finalResult
                });

                return;
            }
        }

        // Similarity analysis disabled
        const similarityResult = { similarityScore: undefined, similarityBreakdown: undefined, codeAnalysis: undefined };

        // Prepare final result without similarity or accuracy data
        const finalResult = {
            status: isAccepted ? 'Accepted' : 'Wrong Answer',
            executionTime: totalTime,
            testResults: testResults,
            output: isAccepted ? 'All test cases passed!' : `Failed on test case ${failedTestCase}`,
            score: isAccepted ? 100 : Math.floor((testResults.filter(t => t.passed).length / testResults.length) * 100)
        };

        await Submission.findByIdAndUpdate(submissionId, finalResult);

        // Cache result without similarity data to avoid cache bloat
        const cacheResult = {
            status: finalResult.status,
            executionTime: finalResult.executionTime,
            testResults: finalResult.testResults,
            output: finalResult.output,
            score: finalResult.score
        };
        await redisClient.setEx(cacheKey, 300, JSON.stringify(cacheResult));

        // Emit final result
        emitToSubmissionRoom(submissionId, {
            submissionId,
            status: finalResult.status,
            message: finalResult.output,
            result: finalResult
        });

        console.log(`Submission ${submissionId} judged as ${finalResult.status} (${totalTime}ms)`);

    } catch (err) {
        console.error(`Error during judging submission ${submissionId}:`, err);
        const errorResult = {
            status: 'Runtime Error',
            output: err.message,
            executionTime: 0
        };

        await Submission.findByIdAndUpdate(submissionId, errorResult);

        // Emit error
        emitToSubmissionRoom(submissionId, {
            submissionId,
            status: 'Runtime Error',
            message: err.message,
            result: errorResult
        });
    }
};

const startWorker = async () => {
    try {
        console.log('Judge Worker: Starting in direct execution mode (no Docker)');
        console.log('Environment variables:');
        console.log('- RABBITMQ_URL:', process.env.RABBITMQ_URL);
        console.log('- MONGO_URI:', process.env.MONGO_URI);
        console.log('- REDIS_URL:', process.env.REDIS_URL);

        const connection = await amqp.connect(process.env.RABBITMQ_URL);
        const channel = await connection.createChannel();
        const queueName = 'submission_queue';

        await channel.assertQueue(queueName, { durable: true });
        await channel.prefetch(1); // Process one submission at a time

        console.log("Enhanced Judge Worker is waiting for submissions...");

        channel.consume(queueName, async (msg) => {
            if (msg.content) {
                const submissionJob = JSON.parse(msg.content.toString());
                const { submissionId, problemId, language, code } = submissionJob;

                console.log(`🔄 Processing submission ${submissionId} for problem ${problemId}`);

                try {
                    // Update submission status to 'Processing'
                    await Submission.findByIdAndUpdate(submissionId, {
                        status: 'Processing',
                        output: 'Code is being executed...'
                    });

                    // Process the submission
                    await judgeCode(submissionId, problemId, language, code);

                    // Acknowledge the message to remove it from the queue
                    channel.ack(msg);
                    console.log(`✅ Completed processing submission ${submissionId}`);
                } catch (error) {
                    console.error(`❌ Error processing submission ${submissionId}:`, error);

                    // Update submission with error status
                    await Submission.findByIdAndUpdate(submissionId, {
                        status: 'Runtime Error',
                        output: 'Internal processing error occurred'
                    });

                    // Acknowledge the message even on error to prevent reprocessing
                    channel.ack(msg);
                }
            }
        }, { noAck: false });

        // Graceful shutdown
        process.on('SIGINT', async () => {
            console.log('Shutting down judge worker...');
            await connection.close();
            await redisClient.quit();
            process.exit(0);
        });

    } catch (err) {
        console.error('❌ Judge Worker startup error:', err);
        console.log('🔄 Retrying in 5 seconds...');
        setTimeout(startWorker, 5000);
    }
};

startWorker();