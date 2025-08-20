#!/bin/bash

# =========================================================
# File: setup_venv.sh
# Purpose: Automated bash script to create virtual environment, install dependencies, and configure the HR Prototype project for development.
# Target: Linux/WSL (local dev) → production Linux
# Config: Uses backend/requirements.txt for dependencies
# Standards: See dev_standards.md
# =========================================================

# ==============================
# Setup Block
# ==============================
# Purpose: Check prerequisites, set up environment, and initialize logging

set -e  # Exit on any error

# Colors for output
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
CYAN='\033[0;36m'
NC='\033[0m' # No Color

# Parse command line arguments
FORCE=false
SKIP_ACTIVATION=false

while [[ $# -gt 0 ]]; do
    case $1 in
        -f|--force)
            FORCE=true
            shift
            ;;
        -s|--skip-activation)
            SKIP_ACTIVATION=true
            shift
            ;;
        -h|--help)
            echo "Usage: $0 [OPTIONS]"
            echo "Options:"
            echo "  -f, --force           Force recreation of virtual environment"
            echo "  -s, --skip-activation Don't activate venv at end"
            echo "  -h, --help           Show this help message"
            exit 0
            ;;
        *)
            echo "Unknown option: $1"
            echo "Use -h or --help for usage information"
            exit 1
            ;;
    esac
done

# Create logs directory if it doesn't exist
mkdir -p logs

# Set up logging
LOG_FILE="logs/venv_setup.log"
TIMESTAMP=$(date '+%Y-%m-%d %H:%M:%S')

# Function to log messages
log_message() {
    echo "[$TIMESTAMP] $1" >> "$LOG_FILE"
}

echo -e "${CYAN}🚀 HR Prototype Environment Setup${NC}"
echo -e "${CYAN}======================================${NC}"
log_message "Starting HR Prototype Environment Setup"

# ==============================
# Main Logic Block
# ==============================
# Purpose: Create venv, install dependencies, verify setup

# Check if Python is installed
echo -e "${YELLOW}Checking Python installation...${NC}"
log_message "Checking Python installation"
if ! command -v python3 &> /dev/null; then
    error_msg="Python 3 not found. Please install Python 3.8+"
    echo -e "${RED}❌ $error_msg${NC}"
    log_message "ERROR: $error_msg"
    echo -e "${YELLOW}On Ubuntu/Debian: sudo apt update && sudo apt install python3 python3-pip python3-venv${NC}"
    echo -e "${YELLOW}On CentOS/RHEL: sudo yum install python3 python3-pip${NC}"
    exit 1
fi

PYTHON_VERSION=$(python3 --version)
echo -e "${GREEN}✅ Python found: $PYTHON_VERSION${NC}"
log_message "Python found: $PYTHON_VERSION"

# Check if virtual environment already exists
if [ -d ".venv" ]; then
    if [ "$FORCE" = true ]; then
        echo -e "${YELLOW}🗑️  Removing existing virtual environment...${NC}"
        log_message "Removing existing virtual environment (forced)"
        rm -rf .venv
    else
        msg="Virtual environment already exists. Use -f or --force to recreate."
        echo -e "${YELLOW}⚠️  $msg${NC}"
        log_message "WARNING: $msg"
        echo -e "${CYAN}To recreate: $0 --force${NC}"
        exit 0
    fi
fi

# Create virtual environment
echo -e "${YELLOW}Creating virtual environment...${NC}"
log_message "Creating virtual environment"
python3 -m venv .venv
if [ $? -ne 0 ]; then
    error_msg="Failed to create virtual environment"
    echo -e "${RED}❌ $error_msg${NC}"
    log_message "ERROR: $error_msg"
    exit 1
fi
echo -e "${GREEN}✅ Virtual environment created successfully${NC}"
log_message "Virtual environment created successfully"

# Activate virtual environment
echo -e "${YELLOW}Activating virtual environment...${NC}"
log_message "Activating virtual environment"
source .venv/bin/activate

# Upgrade pip and log version
echo -e "${YELLOW}Upgrading pip...${NC}"
log_message "Upgrading pip"
PIP_BEFORE=$(python -m pip --version 2>&1)
python -m pip install --upgrade pip || {
    msg="Failed to upgrade pip, continuing..."
    echo -e "${YELLOW}⚠️  $msg${NC}"
    log_message "WARNING: $msg"
}
PIP_AFTER=$(python -m pip --version 2>&1)
echo -e "${GREEN}✅ Pip upgraded successfully${NC}"
log_message "Pip upgraded: $PIP_BEFORE -> $PIP_AFTER"

# Install dependencies and log versions
echo -e "${YELLOW}Installing dependencies from requirements.txt...${NC}"
log_message "Installing dependencies from requirements.txt"
if [ -f "backend/requirements.txt" ]; then
    INSTALL_OUTPUT=$(pip install -r backend/requirements.txt 2>&1)
    if [ $? -ne 0 ]; then
        error_msg="Failed to install dependencies"
        echo -e "${RED}❌ $error_msg${NC}"
        log_message "ERROR: $error_msg"
        echo -e "${YELLOW}Try installing individually:${NC}"
        echo -e "${CYAN}pip install fastapi uvicorn PyJWT python-jose[cryptography] sqlalchemy alembic pytest${NC}"
        exit 1
    fi
    echo -e "${GREEN}✅ All dependencies installed successfully${NC}"
    log_message "Dependencies installed successfully from requirements.txt"

    # Log installed package versions
    pip list --format=freeze >> "$LOG_FILE"
    log_message "Installed packages logged to $LOG_FILE"
else
    echo -e "${YELLOW}⚠️  backend/requirements.txt not found, installing core dependencies...${NC}"
    log_message "WARNING: requirements.txt not found, installing core dependencies"
    INSTALL_OUTPUT=$(pip install fastapi uvicorn PyJWT python-jose[cryptography] sqlalchemy alembic pytest 2>&1)
    if [ $? -ne 0 ]; then
        error_msg="Failed to install core dependencies"
        echo -e "${RED}❌ $error_msg${NC}"
        log_message "ERROR: $error_msg"
        exit 1
    fi
    echo -e "${GREEN}✅ Core dependencies installed successfully${NC}"
    log_message "Core dependencies installed successfully"
fi
log_message "Installation output: $INSTALL_OUTPUT"

# Verify installation with comprehensive test
echo -e "${YELLOW}Running comprehensive import validation...${NC}"
log_message "Running comprehensive import validation"

VALIDATION_OUTPUT=$(python validate_imports.py 2>&1)
VALIDATION_EXIT_CODE=$?

# Log the validation output
log_message "Validation script output:"
echo "$VALIDATION_OUTPUT" | while IFS= read -r line; do
    log_message "  $line"
done

if [ $VALIDATION_EXIT_CODE -eq 0 ]; then
    echo -e "${GREEN}🎉 All dependencies verified successfully!${NC}"
    log_message "Comprehensive validation passed"
else
    echo -e "${YELLOW}⚠️  Some validation tests failed - check logs/validate_imports.log${NC}"
    log_message "WARNING: Comprehensive validation failed with exit code $VALIDATION_EXIT_CODE"
fi

# Also run simple import test as backup
echo -e "${YELLOW}Running backup import tests...${NC}"
TEST_IMPORTS=("fastapi" "uvicorn" "jwt" "sqlalchemy")
FAILED_IMPORTS=()

for import_name in "${TEST_IMPORTS[@]}"; do
    if python -c "import $import_name; print(f'✅ $import_name imported successfully')" 2>/dev/null; then
        log_message "Backup import test passed: $import_name"
    else
        FAILED_IMPORTS+=("$import_name")
        log_message "ERROR: Backup import test failed: $import_name"
    fi
done

if [ ${#FAILED_IMPORTS[@]} -eq 0 ]; then
    log_message "Backup import tests passed"
else
    failed_list=$(IFS=', '; echo "${FAILED_IMPORTS[*]}")
    log_message "WARNING: Backup imports failed: $failed_list"
fi

# ==============================
# Finalization Block
# ==============================
# Purpose: Provide next steps, log completion, and cleanup

log_message "Setup completed successfully"
log_message "Finalizing setup process"

echo ""
echo -e "${GREEN}🎯 Setup Complete!${NC}"
echo -e "${GREEN}==================${NC}"
echo ""
echo -e "${CYAN}Next steps:${NC}"
echo -e "${NC}1. In VS Code: Select the Python interpreter from .venv${NC}"
echo -e "${NC}2. To activate manually: source .venv/bin/activate${NC}"
echo -e "${NC}3. To run the backend: cd backend; python main.py${NC}"
echo -e "${NC}4. Access API at: http://localhost:8000${NC}"
echo ""
echo -e "${CYAN}Useful commands:${NC}"
echo -e "${NC}- Deactivate venv: deactivate${NC}"
echo -e "${NC}- Update dependencies: pip install -r backend/requirements.txt --upgrade${NC}"
echo -e "${NC}- Check installed packages: pip list${NC}"
echo ""
echo -e "${YELLOW}VS Code tip: Reload window to refresh Pylance${NC}"
echo -e "${CYAN}📋 Check logs/venv_setup.log for detailed installation information${NC}"

log_message "Setup instructions displayed to user"

if [ "$SKIP_ACTIVATION" = false ]; then
    echo ""
    echo -e "${GREEN}Keeping virtual environment activated...${NC}"
    echo -e "${NC}Run 'deactivate' when done, or exit this shell session.${NC}"
    log_message "Virtual environment remains activated"
else
    deactivate
    echo -e "${YELLOW}Virtual environment deactivated.${NC}"
    log_message "Virtual environment deactivated"
fi

log_message "Setup process completed successfully"