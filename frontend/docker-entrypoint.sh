#!/bin/sh

# Replace environment variables in JavaScript files
# This allows us to configure API endpoints at runtime

# Default values
API_URL=${API_URL:-"http://localhost:5000/api"}
SOCKET_URL=${SOCKET_URL:-"http://localhost:5000"}

echo "Configuring frontend with:"
echo "API_URL: $API_URL"
echo "SOCKET_URL: $SOCKET_URL"

# Find and replace API_URL in built JavaScript files
find /usr/share/nginx/html -name "*.js" -exec sed -i "s|http://localhost:5000/api|$API_URL|g" {} \;
find /usr/share/nginx/html -name "*.js" -exec sed -i "s|http://localhost:5000|$SOCKET_URL|g" {} \;

# Execute the main command
exec "$@"
