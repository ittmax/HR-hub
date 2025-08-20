# =========================================================
# File: dependencies.py
# Purpose: Shared dependencies for FastAPI routes in the HR Prototype System.
# Target: Windows (local dev) → future Linux/WSL
# Config: All settings pulled from config.json
# Standards: See dev_standards.md
# =========================================================

# ==============================
# Setup Block
# ==============================
# Purpose: Import dependencies for database and authentication

from sqlalchemy.orm import Session
import sys
import os
sys.path.append(os.path.dirname(os.path.dirname(__file__)))
from database.schema import SessionLocal
from auth import get_current_user

# ==============================
# Main Logic Block
# ==============================
# Purpose: Define reusable dependency functions

def get_db():
    """Dependency to get database session."""
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

# ==============================
# Finalization Block
# ==============================
# Purpose: Export dependencies for use in other modules

# Dependencies are automatically available for import
# No cleanup needed for this module