# =========================================================
# File: db_utils.py
# Purpose: Database utility functions for HR Prototype, providing CRUD operations with configurable DB support (SQLite/PostgreSQL).
# Target: Windows (local dev) → future Linux/WSL
# Config: All settings pulled from config.json (e.g., db_type, db_path)
# =========================================================

import json
import os
import sqlite3
from hr_logging import log_info, log_error, log_warning  # Import logging utility

# ==============================
# Setup Block
# ==============================
# Purpose: Load config, establish DB connection, initialize DB if needed

# Load configuration from config.json
CONFIG_PATH = os.path.join(os.path.dirname(__file__), '..', 'config', 'config.json')
try:
    with open(CONFIG_PATH, 'r') as config_file:
        config = json.load(config_file)
    log_info("Configuration loaded successfully in db_utils.py")
except Exception as e:
    log_error(f"Failed to load config.json in db_utils.py: {str(e)}")
    raise

# Extract DB config values
DB_TYPE = config.get('db_type', 'sqlite')
DB_PATH = config.get('db_path', './db/hr_prototype.db')

# Global connection variable
conn = None

def initialize_db():
    """Initialize database connection and create tables if they don't exist."""
    global conn
    try:
        if DB_TYPE == 'sqlite':
            conn = sqlite3.connect(DB_PATH)
            log_info(f"Connected to SQLite database at {DB_PATH}")
        else:
            log_warning(f"DB type {DB_TYPE} not yet implemented, using SQLite as fallback")
            conn = sqlite3.connect(DB_PATH)
        # Placeholder: Create tables if they don't exist
        create_tables()
    except Exception as e:
        log_error(f"Failed to initialize database: {str(e)}")
        raise

def create_tables():
    """Create necessary database tables."""
    if conn:
        cursor = conn.cursor()
        # Placeholder: Define and create tables based on schema
        log_info("Database tables initialized (placeholder)")

# ==============================
# Main Logic Block
# ==============================
# Purpose: Define DB CRUD operations for each entity

def get_all_employees():
    """Retrieve all employees from the database."""
    if not conn:
        initialize_db()
    try:
        cursor = conn.cursor()
        # Placeholder: Replace with actual query
        log_info("Fetching all employees from DB")
        return [{"id": 1, "name": "John Doe", "position": "Manager"}]  # Mock data
    except Exception as e:
        log_error(f"Error fetching employees: {str(e)}")
        return []

def create_employee(employee: dict):
    """Create a new employee in the database."""
    if not conn:
        initialize_db()
    try:
        cursor = conn.cursor()
        # Placeholder: Replace with actual insert
        log_info(f"Creating employee in DB: {employee}")
        conn.commit()
        return {"message": "Employee created", "id": 1}  # Mock response
    except Exception as e:
        log_error(f"Error creating employee: {str(e)}")
        return None

def get_employee_by_id(employee_id: int):
    """Retrieve a specific employee by ID."""
    if not conn:
        initialize_db()
    try:
        cursor = conn.cursor()
        # Placeholder: Replace with actual query
        log_info(f"Fetching employee ID {employee_id} from DB")
        return {"id": employee_id, "name": "Sample Employee"}  # Mock data
    except Exception as e:
        log_error(f"Error fetching employee {employee_id}: {str(e)}")
        return None

def update_employee(employee_id: int, employee: dict):
    """Update an existing employee in the database."""
    if not conn:
        initialize_db()
    try:
        cursor = conn.cursor()
        # Placeholder: Replace with actual update
        log_info(f"Updating employee ID {employee_id} in DB")
        conn.commit()
        return {"message": "Employee updated"}
    except Exception as e:
        log_error(f"Error updating employee {employee_id}: {str(e)}")
        return None

def delete_employee(employee_id: int):
    """Delete an employee from the database."""
    if not conn:
        initialize_db()
    try:
        cursor = conn.cursor()
        # Placeholder: Replace with actual delete
        log_info(f"Deleting employee ID {employee_id} from DB")
        conn.commit()
        return {"message": "Employee deleted"}
    except Exception as e:
        log_error(f"Error deleting employee {employee_id}: {str(e)}")
        return None

# Similar functions for positions, absences, applications
def get_all_positions():
    """Retrieve all positions from the database."""
    log_info("Fetching all positions from DB")
    return [{"id": 1, "title": "Manager", "department": "HR"}]  # Mock data

def get_all_absences():
    """Retrieve all absences from the database."""
    log_info("Fetching all absences from DB")
    return [{"id": 1, "employee_id": 1, "reason": "Vacation"}]  # Mock data

def get_all_applications():
    """Retrieve all applications from the database."""
    log_info("Fetching all applications from DB")
    return [{"id": 1, "candidate_name": "Jane Smith", "position": "Analyst"}]  # Mock data

# ==============================
# Finalization Block
# ==============================
# Purpose: Cleanup DB connections

def close_db_connection():
    """Close the database connection."""
    global conn
    if conn:
        conn.close()
        log_info("Database connection closed")
        conn = None