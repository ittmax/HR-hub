# =========================================================
# File: main.py
# Purpose: Main entry point for the HR Prototype FastAPI backend, handling server setup, routing, and configuration-driven initialization.
# Target: Windows (local dev) → future Linux/WSL
# Config: All settings pulled from config.json (e.g., server_port)
# =========================================================

import json
import os
from fastapi import FastAPI, HTTPException, status
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse
from hr_logging import log_info, log_error  # Import logging utility

# ==============================
# Setup Block
# ==============================
# Purpose: Load config, initialize app, set up environment

# Load configuration from config.json
CONFIG_PATH = os.path.join(os.path.dirname(__file__), '..', 'config', 'config.json')
try:
    with open(CONFIG_PATH, 'r') as config_file:
        config = json.load(config_file)
    log_info("Configuration loaded successfully from config.json")
except Exception as e:
    log_error(f"Failed to load config.json: {str(e)}")
    raise

# Extract config values
SERVER_PORT = config.get('server_port', 8000)
JWT_SECRET = config.get('jwt_secret', 'default-secret')
JWT_EXPIRY_HOURS = config.get('jwt_expiry_hours', 24)

# ==============================
# Dependency Check
# ==============================
# Purpose: Verify all required dependencies are installed

def check_dependencies():
    """Check if all required dependencies are installed."""
    required_modules = {
        'fastapi': 'FastAPI web framework',
        'uvicorn': 'ASGI server',
        'jwt': 'JWT token handling',
        'sqlalchemy': 'Database ORM',
        'sqlalchemy.ext.declarative': 'SQLAlchemy declarative base',
        'sqlalchemy.orm': 'SQLAlchemy ORM functionality'
    }

    missing_modules = []

    for module, description in required_modules.items():
        try:
            if '.' in module:
                # Handle submodules like 'sqlalchemy.ext.declarative'
                parts = module.split('.')
                __import__(parts[0])
                # For submodules, we just check if the main module imports
            else:
                __import__(module)
            log_info(f"✓ {description} ({module}) - OK")
        except ImportError:
            missing_modules.append(f"{description} ({module})")
            log_error(f"✗ {description} ({module}) - MISSING")

    if missing_modules:
        error_msg = f"""
        Missing required dependencies:
        {chr(10).join(f"  - {mod}" for mod in missing_modules)}

        Please install missing dependencies using:
        pip install -r backend/requirements.txt
        """
        log_error(error_msg)
        raise ImportError(error_msg)

    log_info("All required dependencies are installed")

# Check dependencies on startup
check_dependencies()

# Import JWT functions from auth module to avoid duplication
from auth import create_access_token, verify_token, get_current_user

# Initialize FastAPI app
app = FastAPI(
    title="HR Prototype API",
    description="API for HR management including employees, positions, absences, and applications",
    version="1.0.0"
)

# ==============================
# Main Logic Block
# ==============================
# Purpose: Import route modules and define core app endpoints

# Import route modules
from routes.employees import router as employees_router
from routes.positions import router as positions_router
from routes.applications import router as applications_router
from routes.absences import router as absences_router
from routes.performance_reviews import router as performance_reviews_router
from routes.time_off import router as time_off_router
from routes.payroll import router as payroll_router
from routes.compliance import router as compliance_router
from routes.benefits import router as benefits_router
from routes.analytics import router as analytics_router
from auth import create_access_token, authenticate_user

# Include route modules with /api prefix
app.include_router(employees_router, prefix="/api/employees")
app.include_router(positions_router, prefix="/api/positions")
app.include_router(applications_router, prefix="/api/applications")
app.include_router(absences_router, prefix="/api/absences")
app.include_router(performance_reviews_router, prefix="/api/reviews", tags=["Performance Reviews"])
app.include_router(time_off_router, prefix="/api/timeoff")
app.include_router(payroll_router, prefix="/api/payroll")
app.include_router(compliance_router, prefix="/api/compliance")
app.include_router(benefits_router, prefix="/api/benefits")
app.include_router(analytics_router, prefix="/api/analytics")

# Mount React frontend static files (only if dist directory exists)
import os
frontend_dist_path = os.path.join(os.path.dirname(__file__), '..', 'frontend', 'dist')
if os.path.exists(frontend_dist_path):
    app.mount("/", StaticFiles(directory=frontend_dist_path, html=True), name="frontend")
    log_info("Frontend static files mounted successfully")
else:
    log_info("Frontend dist directory not found - running in API-only mode (run 'npm run build' in frontend directory for production)")

# Core application endpoints
@app.get("/")
def read_root():
    """Root endpoint to verify API is running."""
    log_info("Root endpoint accessed")
    return {"message": "Welcome to HR Prototype API"}

@app.get("/health")
def health_check():
    """Health check endpoint for monitoring."""
    log_info("Health check endpoint accessed")
    return {"status": "healthy", "config_loaded": True}

@app.get("/config")
def get_config():
    """Serve frontend configuration (API URL, etc.)."""
    log_info("Config endpoint accessed")
    return {
        "api_base_url": f"http://localhost:{SERVER_PORT}",
        "auth_mode": config.get('auth_mode', 'jwt')
    }

@app.post("/login")
def login(user: dict):
    """Authenticate user and return JWT token."""
    try:
        username = user.get("username")
        password = user.get("password")

        if not username or not password:
            raise HTTPException(status_code=400, detail="Username and password required")

        user_data = authenticate_user(username, password)
        if user_data:
            access_token = create_access_token(data={"sub": user_data["username"], "role": user_data["role"]})
            log_info(f"User {username} logged in successfully")
            return {"access_token": access_token, "token_type": "bearer"}
        else:
            raise HTTPException(status_code=401, detail="Invalid credentials")
    except HTTPException:
        raise
    except Exception as e:
        log_error(f"Login error: {str(e)}")
        raise HTTPException(status_code=500, detail="Internal server error")

# Catch-all route for React Router (serves index.html for any non-API route)
@app.get("/{full_path:path}")
async def serve_react_app(full_path: str):
    """Serve React app for any route not handled by API endpoints."""
    return FileResponse("../frontend/dist/index.html")

# ==============================
# Finalization Block
# ==============================
# Purpose: Cleanup and app shutdown handling

@app.on_event("shutdown")
def shutdown_event():
    """Handle app shutdown for cleanup."""
    log_info("FastAPI app is shutting down")
    from hr_logging import shutdown_logging
    shutdown_logging()

if __name__ == "__main__":
    import uvicorn
    log_info(f"Starting FastAPI server on port {SERVER_PORT}")
    uvicorn.run(app, host="0.0.0.0", port=SERVER_PORT)