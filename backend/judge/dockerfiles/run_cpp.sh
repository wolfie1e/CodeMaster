#!/bin/bash

# Read the C++ code from stdin
cat > solution.cpp

# Compile the C++ code
g++ -o solution solution.cpp -std=c++17 -O2 2>&1

# Check if compilation was successful
if [ $? -ne 0 ]; then
    echo "Compilation Error"
    exit 1
fi

# Run the C++ program with timeout
timeout 5s ./solution 2>&1

# Check the exit status
EXIT_CODE=$?
if [ $EXIT_CODE -eq 124 ]; then
    echo "Time Limit Exceeded"
    exit 124
elif [ $EXIT_CODE -ne 0 ]; then
    echo "Runtime Error"
    exit $EXIT_CODE
fi
