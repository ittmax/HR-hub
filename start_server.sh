#!/bin/bash

# HR Prototype Server Startup Script
# This script ensures proper PYTHONPATH and starts the FastAPI server

# Set the Python path to the parent directory so imports work correctly
export PYTHONPATH="$(dirname "$PWD")"

echo "🚀 Starting HR Prototype Server..."
echo "PYTHONPATH: $PYTHONPATH"

# Start the server
python backend/main.py