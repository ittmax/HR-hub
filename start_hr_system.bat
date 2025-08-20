@echo off
REM HR Prototype - One-Click Startup
REM This batch file sets up and starts the entire HR system automatically

echo ========================================
echo 🚀 HR PROTOTYPE - ONE-CLICK STARTUP
echo ========================================
echo.

REM Check if we're in the right directory
if not exist "backend\main.py" (
    echo ❌ Error: Please run this script from the HR Prototype root directory
    echo    (where backend/main.py is located)
    pause
    exit /b 1
)

echo ✅ Found HR Prototype files
echo.

REM Check if Python is installed
python --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Error: Python not found!
    echo    Please install Python 3.8+ from https://python.org
    echo    Make sure to check "Add Python to PATH" during installation
    pause
    exit /b 1
)

echo ✅ Python found
echo.

REM Check if virtual environment exists
if not exist ".venv\Scripts\activate.bat" (
    echo ⚠️  Virtual environment not found. Setting up...
    call setup_venv.ps1
    if errorlevel 1 (
        echo ❌ Setup failed!
        pause
        exit /b 1
    )
    echo ✅ Setup completed
    echo.
)

REM Activate virtual environment
echo 🔄 Activating virtual environment...
call .venv\Scripts\activate.bat
echo ✅ Virtual environment activated
echo.

REM Set Python path and start server
echo 🚀 Starting HR Prototype server...
echo.
echo ========================================
echo 🌐 SERVER STARTING...
echo ========================================
echo.
echo 📋 Access your system at:
echo    API: http://localhost:8000
echo    Documentation: http://localhost:8000/docs
echo    Health Check: http://localhost:8000/health
echo.
echo 🔑 Default Login:
echo    Username: admin
echo    Password: password
echo.
echo ========================================
echo.

REM Set Python path and start server
set PYTHONPATH=%CD%
python backend/main.py

REM Keep window open if server crashes
echo.
echo ========================================
echo ⚠️  SERVER STOPPED
echo ========================================
echo.
echo If the server crashed, check the error messages above.
echo You can restart by running this script again.
echo.
pause