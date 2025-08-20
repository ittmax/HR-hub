# HR Prototype - Ultimate One-Click Startup
# This script sets up everything and opens your browser automatically

param(
    [switch]$NoBrowser
)

Write-Host "🚀 HR PROTOTYPE - ULTIMATE ONE-CLICK STARTUP" -ForegroundColor Cyan
Write-Host "============================================" -ForegroundColor Cyan

# Check if we're in the right directory
if (-not (Test-Path "backend/main.py")) {
    Write-Host "❌ Error: Please run this script from the HR Prototype root directory" -ForegroundColor Red
    Write-Host "   (where backend/main.py is located)" -ForegroundColor Red
    Read-Host "Press Enter to exit"
    exit 1
}

Write-Host "✅ Found HR Prototype files" -ForegroundColor Green

# Check Python installation
try {
    $pythonVersion = & python --version 2>&1
    Write-Host "✅ Python found: $pythonVersion" -ForegroundColor Green
} catch {
    Write-Host "❌ Error: Python not found!" -ForegroundColor Red
    Write-Host "   Please install Python 3.8+ from https://python.org" -ForegroundColor Red
    Write-Host "   Make sure to check 'Add Python to PATH' during installation" -ForegroundColor Yellow
    Read-Host "Press Enter to exit"
    exit 1
}

# Check/setup virtual environment
if (-not (Test-Path ".venv/Scripts/activate.ps1")) {
    Write-Host "⚠️  Virtual environment not found. Setting up..." -ForegroundColor Yellow
    & .\setup_venv.ps1
    if ($LASTEXITCODE -ne 0) {
        Write-Host "❌ Setup failed!" -ForegroundColor Red
        Read-Host "Press Enter to exit"
        exit 1
    }
    Write-Host "✅ Setup completed" -ForegroundColor Green
}

# Activate virtual environment
Write-Host "🔄 Activating virtual environment..." -ForegroundColor Yellow
& .venv/Scripts/activate.ps1
Write-Host "✅ Virtual environment activated" -ForegroundColor Green

# Open browser
if (-not $NoBrowser) {
    Write-Host "🌐 Opening browser..." -ForegroundColor Cyan
    try {
        Start-Process "http://localhost:8000/docs"
        Write-Host "✅ Browser opened to API documentation" -ForegroundColor Green
    } catch {
        Write-Host "⚠️  Could not open browser automatically" -ForegroundColor Yellow
    }
}

Write-Host ""
Write-Host "🎯 HR PROTOTYPE SYSTEM STARTING" -ForegroundColor Green
Write-Host "==================================" -ForegroundColor Green
Write-Host ""
Write-Host "🌐 Access Points:" -ForegroundColor Cyan
Write-Host "   📖 Documentation: http://localhost:8000/docs" -ForegroundColor White
Write-Host "   🔗 API Base:       http://localhost:8000" -ForegroundColor White
Write-Host "   💓 Health Check:   http://localhost:8000/health" -ForegroundColor White
Write-Host ""
Write-Host "🔑 Default Login:" -ForegroundColor Cyan
Write-Host "   Username: admin" -ForegroundColor White
Write-Host "   Password: password" -ForegroundColor White
Write-Host ""
Write-Host "⚡ Server starting..." -ForegroundColor Green
Write-Host "Press Ctrl+C to stop the server" -ForegroundColor Yellow
Write-Host ""

# Set Python path and start server
$env:PYTHONPATH = $pwd.Path
python backend/main.py

Write-Host ""
Write-Host "🛑 SERVER STOPPED" -ForegroundColor Yellow
Write-Host "Run this script again to restart" -ForegroundColor Cyan
Read-Host "Press Enter to exit"