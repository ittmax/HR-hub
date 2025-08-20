# 🚀 HR Prototype - Quick Start Guide

This guide will get your HR Prototype system up and running in minutes!

## Prerequisites

- **Python 3.8+** installed on your system
- **Internet connection** for downloading dependencies
- **Terminal/Command Prompt** access

---

## 🎯 Quick Start (Automated - Recommended)

### Windows - One-Click (Double-Click!)
**Just double-click this file:** `start_hr_system.bat`

Or run in PowerShell:
```powershell
.\start_hr_system.ps1
```

**What happens:**
- ✅ Automatically sets up everything
- ✅ Opens your browser to API documentation
- ✅ Starts server with all access URLs displayed
- ✅ Handles all errors automatically

### Windows - Standard Automated
```powershell
# Navigate to project directory
cd path/to/hr-prototype

# Run automated setup
.\setup_venv.ps1

# That's it! The server will start automatically
```

### Linux/WSL - One-Click
```bash
# Navigate to project directory
cd path/to/hr-prototype

# Make setup script executable
chmod +x setup_venv.sh

# Run automated setup
./setup_venv.sh

# That's it! The server will start automatically
```

**What the automated setup does:**
✅ Creates Python virtual environment
✅ Installs all required dependencies
✅ Validates installations
✅ Starts the API server on port 8000
✅ Provides helpful next steps

---

## 🔧 Manual Setup (Alternative)

### Step 1: Create Virtual Environment
```bash
# Windows
python -m venv .venv
.venv\Scripts\activate

# Linux/Mac
python3 -m venv .venv
source .venv/bin/activate
```

### Step 2: Install Dependencies
```bash
# Install from requirements file
pip install -r backend/requirements.txt

# Or install individually
pip install fastapi uvicorn PyJWT python-jose[cryptography] sqlalchemy alembic pytest
```

### Step 3: Start the Server
```bash
# Windows
$env:PYTHONPATH = $pwd.Path
python backend/main.py

# Linux/Mac
export PYTHONPATH=$PWD
python backend/main.py
```

---

## 🌐 Access Your Application

Once the server starts, you can access:

### API Endpoints
- **Main API:** http://localhost:8000/
- **Health Check:** http://localhost:8000/health
- **Interactive Documentation:** http://localhost:8000/docs
- **Alternative Documentation:** http://localhost:8000/redoc

### Default Login Credentials
- **Username:** admin
- **Password:** password

---

## 🧪 Test the System

### 1. Health Check
```bash
curl http://localhost:8000/health
# Expected: {"status":"healthy","config_loaded":true}
```

### 2. Login Test
```bash
curl -X POST "http://localhost:8000/login" \
     -H "Content-Type: application/json" \
     -d '{"username":"admin","password":"password"}'
# Returns JWT token for authentication
```

### 3. Access Protected Endpoints
```bash
# Replace YOUR_TOKEN with the token from login
curl -H "Authorization: Bearer YOUR_TOKEN" \
     http://localhost:8000/employees
```

---

## 📁 Project Structure

```
hr-prototype/
├── backend/           # FastAPI backend
│   ├── main.py        # Main application
│   ├── auth.py        # Authentication
│   ├── hr_logging.py  # Logging system
│   └── routes/        # API endpoints
├── frontend/          # React frontend (future)
├── database/          # Database models
├── config/            # Configuration files
├── docs/              # Documentation
├── logs/              # Application logs
├── setup_venv.ps1     # Windows setup script
├── setup_venv.sh      # Linux/Mac setup script
└── validate_imports.py # Dependency validation
```

---

## 🔍 Troubleshooting

### "Python not found"
- Install Python 3.8+ from https://python.org
- Ensure Python is in your PATH
- On Windows, restart PowerShell after installation

### "Permission denied" on Linux/Mac
```bash
# Make setup script executable
chmod +x setup_venv.sh

# Or run with bash
bash setup_venv.sh
```

### "Port 8000 already in use"
- Change port in `config/config.json`
- Find what's using port 8000: `netstat -tlnp | grep :8000`
- Kill the process or use a different port

### "Import errors"
- Ensure you're in the virtual environment
- Run: `python validate_imports.py`
- Check logs in `logs/import_validation.log`

### VS Code Pylance Errors
- Reload VS Code window: `Ctrl+Shift+P` → "Reload Window"
- Select the correct Python interpreter: `.venv`
- Wait for Pylance to refresh

---

## 📋 API Reference

### Authentication
```bash
POST /login
Content-Type: application/json

{
  "username": "admin",
  "password": "password"
}
```

### Employees
```bash
GET /employees    # List all employees
POST /employees   # Create new employee
GET /employees/{id}    # Get specific employee
PUT /employees/{id}    # Update employee
DELETE /employees/{id} # Delete employee
```

### Other Endpoints
- `GET /positions` - Job positions
- `GET /absences` - Absence requests
- `GET /applications` - Job applications

All protected endpoints require JWT authentication:
```
Authorization: Bearer YOUR_JWT_TOKEN
```

---

## 🆘 Need Help?

1. Check the logs: `logs/venv_setup.log`
2. Run validation: `python validate_imports.py`
3. View API docs: http://localhost:8000/docs
4. Check existing documentation in `docs/`

---

## 🎉 You're All Set!

Your HR Prototype system is now running! 🚀

- **API Server:** http://localhost:8000
- **Interactive Documentation:** http://localhost:8000/docs
- **Health Check:** http://localhost:8000/health

Start exploring the API endpoints and building your HR management solution!