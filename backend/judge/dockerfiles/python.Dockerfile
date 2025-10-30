# Use a minimal Python image
FROM python:3.10-slim

# Install necessary packages
RUN apt-get update && apt-get install -y \
    timeout \
    && rm -rf /var/lib/apt/lists/*

# Create a non-root user for security
RUN groupadd -r coder && useradd -r -g coder -d /home/coder -s /sbin/nologin -c "Coder User" coder

# Set working directory
WORKDIR /home/coder

# Copy execution script
COPY run_python.sh /home/coder/
RUN chmod +x /home/coder/run_python.sh

# Change ownership to coder user
RUN chown -R coder:coder /home/coder

# Switch to non-root user
USER coder

# Set the entrypoint
ENTRYPOINT ["/home/coder/run_python.sh"]