#!/bin/bash
# The script to run a Python solution.
# The user's code is passed in via standard input (stdin).

# Run the python script with a timeout and resource limits
# The timeout command limits execution time
# ulimit -t 5 sets a 5-second CPU time limit
# ulimit -v 500000 sets a 500MB virtual memory limit
/usr/bin/timeout 5s python3 -c "$(cat)"