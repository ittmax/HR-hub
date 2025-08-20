#!/usr/bin/env python3

# =========================================================
# File: validate_imports.py
# Purpose: Validate that all required Python imports are working correctly for HR Prototype
# Target: Windows (local dev) → future Linux/WSL
# Config: Tests imports required by backend components
# Standards: See dev_standards.md
# =========================================================

# ==============================
# Setup Block
# ==============================
# Purpose: Import required modules and set up logging

import sys
import os
import datetime

# Add backend directory to path for imports
sys.path.insert(0, os.path.join(os.path.dirname(__file__), 'backend'))

# Set up logging to file
log_dir = "logs"
os.makedirs(log_dir, exist_ok=True)
log_file = os.path.join(log_dir, "import_validation.log")

def log_message(message):
    """Log a message with timestamp to both console and file."""
    timestamp = datetime.datetime.now().strftime("%Y-%m-%d %H:%M:%S")
    log_entry = f"[{timestamp}] {message}"
    print(log_entry)
    with open(log_file, 'a') as f:
        f.write(log_entry + '\n')

# ==============================
# Main Logic Block
# ==============================
# Purpose: Test all critical imports and validate functionality

def test_imports():
    """Test all required imports and return results."""

    # Define imports to test with their purposes
    imports_to_test = {
        'fastapi': 'Web framework for API development',
        'uvicorn': 'ASGI server for FastAPI',
        'jwt': 'JSON Web Token handling',
        'sqlalchemy': 'Database ORM',
        'sqlalchemy.ext.declarative': 'SQLAlchemy declarative base',
        'sqlalchemy.orm': 'SQLAlchemy ORM functionality',
        'backend.auth': 'Authentication utilities',
        'backend.logging': 'Logging utilities'
    }

    results = {
        'passed': [],
        'failed': [],
        'errors': []
    }

    log_message("Starting import validation tests...")

    for module_name, purpose in imports_to_test.items():
        try:
            # Handle submodules
            if '.' in module_name:
                parts = module_name.split('.')
                # Import parent module first
                __import__(parts[0])
                # Then import the submodule
                module = __import__(module_name, fromlist=[''])
            else:
                module = __import__(module_name)

            results['passed'].append({
                'module': module_name,
                'purpose': purpose,
                'version': getattr(module, '__version__', 'N/A')
            })

            log_message(f"✅ PASS: {module_name} - {purpose}")

        except ImportError as e:
            results['failed'].append({
                'module': module_name,
                'purpose': purpose,
                'error': str(e)
            })
            log_message(f"❌ FAIL: {module_name} - ImportError: {e}")

        except Exception as e:
            results['errors'].append({
                'module': module_name,
                'purpose': purpose,
                'error': str(e)
            })
            log_message(f"⚠️  ERROR: {module_name} - {type(e).__name__}: {e}")

    return results

def test_basic_functionality():
    """Test basic functionality of imported modules."""
    log_message("Testing basic functionality...")

    try:
        # Test JWT encoding/decoding
        import jwt
        from datetime import datetime, timedelta

        # Create a test token
        test_payload = {"sub": "test", "exp": datetime.utcnow() + timedelta(minutes=5)}
        test_secret = "test-secret-key"

        token = jwt.encode(test_payload, test_secret, algorithm="HS256")
        decoded = jwt.decode(token, test_secret, algorithms=["HS256"])

        log_message("✅ PASS: JWT encoding/decoding works correctly")

    except Exception as e:
        log_message(f"❌ FAIL: JWT functionality test failed: {e}")
        return False

    return True

# ==============================
# Main Execution Block
# ==============================

if __name__ == "__main__":
    log_message("=== HR Prototype Import Validation ===")
    log_message(f"Python version: {sys.version}")
    log_message(f"Working directory: {os.getcwd()}")

    # Run import tests
    results = test_imports()

    # Run functionality tests
    functionality_ok = test_basic_functionality()

    # ==============================
    # Finalization Block
    # ==============================
    # Purpose: Summarize results and provide recommendations

    log_message("\n=== VALIDATION SUMMARY ===")

    # Summary statistics
    total_tests = len(results['passed']) + len(results['failed']) + len(results['errors'])
    passed_count = len(results['passed'])
    failed_count = len(results['failed'])
    error_count = len(results['errors'])

    log_message(f"Total tests: {total_tests}")
    log_message(f"Passed: {passed_count}")
    log_message(f"Failed: {failed_count}")
    log_message(f"Errors: {error_count}")

    # Overall status
    if failed_count == 0 and error_count == 0 and functionality_ok:
        log_message("🎉 ALL TESTS PASSED - Environment is ready!")
        log_message("You can now run the HR Prototype backend.")
        sys.exit(0)
    else:
        log_message("⚠️  SOME TESTS FAILED - Environment needs attention")

        if failed_count > 0:
            log_message("\nFailed imports (missing dependencies):")
            for item in results['failed']:
                log_message(f"  - {item['module']}: {item['purpose']}")
                log_message(f"    Error: {item['error']}")

        if error_count > 0:
            log_message("\nImport errors (configuration issues):")
            for item in results['errors']:
                log_message(f"  - {item['module']}: {item['purpose']}")
                log_message(f"    Error: {item['error']}")

        log_message("\nRecommendations:")
        log_message("1. Ensure you're running this from the virtual environment")
        log_message("2. Install missing dependencies: pip install -r backend/requirements.txt")
        log_message("3. Check that Python path includes the backend directory")
        log_message("4. Verify virtual environment is activated")

        sys.exit(1)