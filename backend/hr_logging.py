# =========================================================
# File: hr_logging.py
# Purpose: Centralized logging utility for consistent log handling across the HR Prototype application, supporting configurable log levels, paths, and formats.
# Target: Windows (local dev) → future Linux/WSL
# Config: All settings pulled from config.json (e.g., log_path)
# Standards: See dev_standards.md
# =========================================================

import json
import logging
import os
from datetime import datetime

# ==============================
# Setup Block
# ==============================
# Purpose: Load config, set up logging environment, and initialize logger

# Load configuration from config.json
CONFIG_PATH = os.path.join(os.path.dirname(__file__), '..', 'config', 'config.json')
with open(CONFIG_PATH, 'r') as config_file:
    config = json.load(config_file)

# Extract config values
LOG_PATH = config.get('log_path', './logs/')
os.makedirs(LOG_PATH, exist_ok=True)  # Ensure log directory exists

# Set up logging configuration
LOG_FILE = os.path.join(LOG_PATH, 'hr_prototype.log')
logging.basicConfig(
    filename=LOG_FILE,
    level=logging.INFO,  # Configurable in future via config.json
    format='%(asctime)s - %(levelname)s - %(message)s'
)

# ==============================
# Main Logic Block
# ==============================
# Purpose: Define logging functions for different levels and utilities

def log_info(message):
    """Log an info-level message with timestamp and level."""
    logging.info(message)

def log_warning(message):
    """Log a warning-level message with timestamp and level."""
    logging.warning(message)

def log_error(message):
    """Log an error-level message with timestamp and level."""
    logging.error(message)

def log_debug(message):
    """Log a debug-level message with timestamp and level."""
    logging.debug(message)

def get_log_summary():
    """Retrieve a summary of recent logs (last 10 entries) for review."""
    if os.path.exists(LOG_FILE):
        with open(LOG_FILE, 'r') as f:
            lines = f.readlines()[-10:]  # Get last 10 lines
        return ''.join(lines)
    return "No logs available."

# ==============================
# Finalization Block
# ==============================
# Purpose: Cleanup and summary logs

def shutdown_logging():
    """Flush and close logging handlers for clean exit."""
    logging.shutdown()
    log_info("Logging system shut down successfully.")