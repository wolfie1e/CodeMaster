#!/bin/bash

# Read the Java code from stdin
cat > Solution.java

# Compile the Java code
javac Solution.java 2>&1

# Check if compilation was successful
if [ $? -ne 0 ]; then
    echo "Compilation Error"
    exit 1
fi

# Run the Java program with timeout
timeout 5s java Solution 2>&1

# Check the exit status
EXIT_CODE=$?
if [ $EXIT_CODE -eq 124 ]; then
    echo "Time Limit Exceeded"
    exit 124
elif [ $EXIT_CODE -ne 0 ]; then
    echo "Runtime Error"
    exit $EXIT_CODE
fi
