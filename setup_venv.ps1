# =========================================================
# File: setup_venv.ps1
# Purpose: Automated PowerShell script to create virtual environment, install dependencies, and configure the HR Prototype project for development.
# Target: Windows (local dev) → future Linux/WSL
# Config: Uses backend/requirements.txt for dependencies
# Standards: See dev_standards.md
# =========================================================

# ==============================
# Setup Block
# ==============================
# Purpose: Check prerequisites, set up environment, and initialize logging

param(
    [switch]$Force,
    [switch]$SkipActivation
)

# Set execution policy for this session
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope Process -Force

# Colors for output
$Green = "Green"
$Yellow = "Yellow"
$Red = "Red"
$Cyan = "Cyan"
$White = "White"

# Create logs directory if it doesn't exist
if (-not (Test-Path "logs")) {
    New-Item -ItemType Directory -Path "logs" | Out-Null
}

# Set up logging
$LogFile = "logs/venv_setup.log"
$Timestamp = Get-Date -Format "yyyy-MM-dd HH:mm:ss"

# Function to log messages
function Write-LogEntry {
    param([string]$Message)
    $LogEntry = "[$Timestamp] $Message"
    Add-Content -Path $LogFile -Value $LogEntry
}

Write-Host "🚀 HR Prototype Environment Setup" -ForegroundColor $Cyan
Write-Host "======================================" -ForegroundColor $Cyan
Write-LogEntry "Starting HR Prototype Environment Setup"

# ==============================
# Main Logic Block
# ==============================
# Purpose: Create venv, install dependencies, verify setup

try {
    # Check if Python is installed
    Write-Host "Checking Python installation..." -ForegroundColor $Yellow
    Write-LogEntry "Checking Python installation"
    $pythonVersion = & python --version 2>&1
    if ($LASTEXITCODE -ne 0) {
        $errorMsg = "Python not found. Please install Python 3.8+ from https://python.org"
        Write-Host "❌ $errorMsg" -ForegroundColor $Red
        Write-LogEntry "ERROR: $errorMsg"
        exit 1
    }
    Write-Host "✅ Python found: $pythonVersion" -ForegroundColor $Green
    Write-LogEntry "Python found: $pythonVersion"

    # Check if virtual environment already exists
    if (Test-Path ".venv" -PathType Container) {
        if ($Force) {
            Write-Host "🗑️  Removing existing virtual environment..." -ForegroundColor $Yellow
            Write-LogEntry "Removing existing virtual environment (forced)"
            Remove-Item -Recurse -Force ".venv"
        } else {
            $msg = "Virtual environment already exists. Use -Force to recreate."
            Write-Host "⚠️  $msg" -ForegroundColor $Yellow
            Write-LogEntry "WARNING: $msg"
            Write-Host "To recreate: .\setup_venv.ps1 -Force" -ForegroundColor $Cyan
            exit 0
        }
    }

    # Create virtual environment
    Write-Host "Creating virtual environment..." -ForegroundColor $Yellow
    Write-LogEntry "Creating virtual environment"
    & python -m venv .venv
    if ($LASTEXITCODE -ne 0) {
        $errorMsg = "Failed to create virtual environment"
        Write-Host "❌ $errorMsg" -ForegroundColor $Red
        Write-LogEntry "ERROR: $errorMsg"
        exit 1
    }
    Write-Host "✅ Virtual environment created successfully" -ForegroundColor $Green
    Write-LogEntry "Virtual environment created successfully"

    # Activate virtual environment
    Write-Host "Activating virtual environment..." -ForegroundColor $Yellow
    Write-LogEntry "Activating virtual environment"
    & .venv\Scripts\activate.ps1

    # Upgrade pip and log version
    Write-Host "Upgrading pip..." -ForegroundColor $Yellow
    Write-LogEntry "Upgrading pip"
    $pipBefore = & python -m pip --version 2>&1
    & python -m pip install --upgrade pip
    if ($LASTEXITCODE -ne 0) {
        $msg = "Failed to upgrade pip, continuing..."
        Write-Host "⚠️  $msg" -ForegroundColor $Yellow
        Write-LogEntry "WARNING: $msg"
    } else {
        $pipAfter = & python -m pip --version 2>&1
        Write-Host "✅ Pip upgraded successfully" -ForegroundColor $Green
        Write-LogEntry "Pip upgraded: $pipBefore -> $pipAfter"
    }

    # Install dependencies and log versions
    Write-Host "Installing dependencies from requirements.txt..." -ForegroundColor $Yellow
    Write-LogEntry "Installing dependencies from requirements.txt"
    if (Test-Path "backend/requirements.txt" -PathType Leaf) {
        $installResult = & pip install -r backend/requirements.txt 2>&1
        if ($LASTEXITCODE -ne 0) {
            $errorMsg = "Failed to install dependencies"
            Write-Host "❌ $errorMsg" -ForegroundColor $Red
            Write-LogEntry "ERROR: $errorMsg"
            Write-Host "Try installing individually:" -ForegroundColor $Yellow
            Write-Host "pip install fastapi uvicorn PyJWT python-jose[cryptography] sqlalchemy alembic pytest" -ForegroundColor $Cyan
            exit 1
        }
        Write-Host "✅ All dependencies installed successfully" -ForegroundColor $Green
        Write-LogEntry "Dependencies installed successfully from requirements.txt"

        # Log installed package versions
        $installedPackages = & pip list --format=freeze
        Write-LogEntry "Installed packages:"
        foreach ($line in $installedPackages) {
            Write-LogEntry "  $line"
        }
    } else {
        Write-Host "⚠️  backend/requirements.txt not found, installing core dependencies..." -ForegroundColor $Yellow
        Write-LogEntry "WARNING: requirements.txt not found, installing core dependencies"
        $installResult = & pip install fastapi uvicorn PyJWT python-jose[cryptography] sqlalchemy alembic pytest 2>&1
        if ($LASTEXITCODE -ne 0) {
            $errorMsg = "Failed to install core dependencies"
            Write-Host "❌ $errorMsg" -ForegroundColor $Red
            Write-LogEntry "ERROR: $errorMsg"
            exit 1
        }
        Write-Host "✅ Core dependencies installed successfully" -ForegroundColor $Green
        Write-LogEntry "Core dependencies installed successfully"
        Write-LogEntry "Installation output: $installResult"
    }

    # Verify installation with comprehensive test
    Write-Host "Running comprehensive import validation..." -ForegroundColor $Yellow
    Write-LogEntry "Running comprehensive import validation"

    $validationResult = & python validate_imports.py 2>&1
    $validationExitCode = $LASTEXITCODE

    # Log the validation output
    Write-LogEntry "Validation script output:"
    foreach ($line in $validationResult) {
        Write-LogEntry "  $line"
    }

    if ($validationExitCode -eq 0) {
        Write-Host "🎉 All dependencies verified successfully!" -ForegroundColor $Green
        Write-LogEntry "Comprehensive validation passed"
    } else {
        Write-Host "⚠️  Some validation tests failed - check logs/validate_imports.log" -ForegroundColor $Yellow
        Write-LogEntry "WARNING: Comprehensive validation failed with exit code $validationExitCode"
    }

    # Also run simple import test as backup
    Write-Host "Running backup import tests..." -ForegroundColor $Yellow
    $testImports = @("fastapi", "uvicorn", "jwt", "sqlalchemy")
    $failedImports = @()

    foreach ($import in $testImports) {
        try {
            & python -c "import $import; print(f'✅ $import imported successfully')" 2>&1 | Out-Null
            Write-LogEntry "Backup import test passed: $import"
        } catch {
            $failedImports += $import
            Write-LogEntry "ERROR: Backup import test failed: $import"
        }
    }

    if ($failedImports.Count -gt 0) {
        $failedList = $failedImports -join ', '
        Write-Host "❌ Backup import test failed for: $failedList" -ForegroundColor $Red
        Write-LogEntry "WARNING: Backup imports failed: $failedList"
    }

    # ==============================
    # Finalization Block
    # ==============================
    # Purpose: Provide next steps, log completion, and cleanup

    Write-LogEntry "Setup completed successfully"
    Write-LogEntry "Finalizing setup process"

    Write-Host ""
    Write-Host "🎯 Setup Complete!" -ForegroundColor $Green
    Write-Host "==================" -ForegroundColor $Green
    Write-Host ""
    Write-Host "Next steps:" -ForegroundColor $Cyan
    Write-Host "1. In VS Code: Ctrl+Shift+P → Python: Select Interpreter → choose '.venv'" -ForegroundColor $White
    Write-Host "2. To activate manually: .venv\Scripts\activate" -ForegroundColor $White
    Write-Host "3. To run the backend: cd backend; python main.py" -ForegroundColor $White
    Write-Host "4. Access API at: http://localhost:8000" -ForegroundColor $White
    Write-Host ""
    Write-Host "Useful commands:" -ForegroundColor $Cyan
    Write-Host "- Deactivate venv: deactivate" -ForegroundColor $White
    Write-Host "- Update dependencies: pip install -r backend/requirements.txt --upgrade" -ForegroundColor $White
    Write-Host "- Check installed packages: pip list" -ForegroundColor $White
    Write-Host ""
    Write-Host "VS Code tip: Reload window (Ctrl+Shift+P → Reload Window) to refresh Pylance" -ForegroundColor $Yellow
    Write-Host "📋 Check logs/venv_setup.log for detailed installation information" -ForegroundColor $Cyan

    Write-LogEntry "Setup instructions displayed to user"

    if (-not $SkipActivation) {
        Write-Host ""
        Write-Host "Keeping virtual environment activated..." -ForegroundColor $Green
        Write-Host "Run 'deactivate' when done, or close this PowerShell session." -ForegroundColor $White
        Write-LogEntry "Virtual environment remains activated"
    } else {
        deactivate
        Write-Host "Virtual environment deactivated." -ForegroundColor $Yellow
        Write-LogEntry "Virtual environment deactivated"
    }

    Write-LogEntry "Setup process completed successfully"

} catch {
    $errorMsg = "Setup failed with error: $($_.Exception.Message)"
    Write-Host "❌ $errorMsg" -ForegroundColor $Red
    Write-Host "Please check the error message and try again." -ForegroundColor $Yellow
    Write-LogEntry "ERROR: $errorMsg"
    exit 1
}