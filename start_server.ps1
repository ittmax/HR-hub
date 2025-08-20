# HR Prototype Server Startup Script
# This script ensures proper PYTHONPATH and starts the FastAPI server

# Set the Python path to the parent directory so imports work correctly
$env:PYTHONPATH = Split-Path -Parent $pwd.Path

Write-Host "🚀 Starting HR Prototype Server..." -ForegroundColor Green
Write-Host "PYTHONPATH: $env:PYTHONPATH" -ForegroundColor Cyan

# Start the server
python backend/main.py