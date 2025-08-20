# =========================================================
# File: auth.py
# Purpose: Authentication utilities and JWT token management for the HR Prototype.
# Target: Windows (local dev) → future Linux/WSL
# Config: All settings pulled from config.json
# Standards: See dev_standards.md
# =========================================================

# ==============================
# Setup Block
# ==============================
# Purpose: Import dependencies, load config, initialize JWT settings

import json
import os
import jwt
from datetime import datetime, timedelta
from fastapi import HTTPException, Depends, status
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from hr_logging import log_info, log_error

# Load configuration from config.json
CONFIG_PATH = os.path.join(os.path.dirname(__file__), '..', 'config', 'config.json')
try:
    with open(CONFIG_PATH, 'r') as config_file:
        config = json.load(config_file)
    log_info("Configuration loaded successfully in auth.py")
except Exception as e:
    log_error(f"Failed to load config.json in auth.py: {str(e)}")
    raise

# Extract JWT configuration
JWT_SECRET = config.get('jwt_secret', 'default-secret-key')
JWT_EXPIRY_HOURS = config.get('jwt_expiry_hours', 24)

# Initialize security scheme
security = HTTPBearer()

# ==============================
# Main Logic Block
# ==============================
# Purpose: Define JWT token functions and authentication dependencies

def create_access_token(data: dict, expires_delta: timedelta = None):
    """Create a JWT access token with the provided data."""
    try:
        to_encode = data.copy()
        if expires_delta:
            expire = datetime.utcnow() + expires_delta
        else:
            expire = datetime.utcnow() + timedelta(hours=JWT_EXPIRY_HOURS)

        to_encode.update({"exp": expire})
        encoded_jwt = jwt.encode(to_encode, JWT_SECRET, algorithm="HS256")
        log_info("JWT access token created successfully")
        return encoded_jwt
    except Exception as e:
        log_error(f"Error creating JWT token: {str(e)}")
        raise

def verify_token(token: str):
    """Verify and decode a JWT token."""
    try:
        payload = jwt.decode(token, JWT_SECRET, algorithms=["HS256"])
        log_info("JWT token verified successfully")
        return payload
    except jwt.PyJWTError as e:
        log_error(f"JWT token verification failed: {str(e)}")
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid token"
        )

def get_current_user(credentials: HTTPAuthorizationCredentials = Depends(security)):
    """Dependency to get current user from JWT token."""
    try:
        payload = verify_token(credentials.credentials)
        username: str = payload.get("sub")
        role: str = payload.get("role", "employee")

        if username is None:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Token missing username"
            )

        user_data = {
            "username": username,
            "role": role,
            "token_payload": payload
        }

        log_info(f"Current user authenticated: {username} with role: {role}")
        return user_data

    except Exception as e:
        log_error(f"Error getting current user: {str(e)}")
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Authentication failed"
        )

def authenticate_user(username: str, password: str):
    """Simple authentication function (for demo purposes)."""
    try:
        # This is a simple demo authentication
        # In production, this would check against a database
        valid_users = {
            "admin": {"password": "password", "role": "admin"},
            "employee": {"password": "password", "role": "employee"}
        }

        if username in valid_users and password == valid_users[username]["password"]:
            log_info(f"User {username} authenticated successfully")
            return {
                "username": username,
                "role": valid_users[username]["role"]
            }
        else:
            log_error(f"Authentication failed for user: {username}")
            return None

    except Exception as e:
        log_error(f"Error in user authentication: {str(e)}")
        return None

# ==============================
# Finalization Block
# ==============================
# Purpose: Cleanup and export functions

# Authentication functions are available for import
# No cleanup needed for this module