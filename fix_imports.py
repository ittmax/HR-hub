#!/usr/bin/env python3

import os
import re

# Files to fix
files_to_fix = [
    'database/schema.py',
    'backend/db_utils.py',
    'backend/absence_flow.py',
    'backend/models.py',
    'backend/onboarding.py',
    'backend/routes/analytics.py',
    'backend/routes/compliance.py',
    'backend/routes/benefits.py',
    'backend/routes/payroll.py',
    'backend/routes/time_off.py',
]

def fix_imports(filepath):
    """Fix backend imports in a file."""
    if not os.path.exists(filepath):
        print(f"File not found: {filepath}")
        return

    with open(filepath, 'r') as f:
        content = f.read()

    # Fix backend. imports
    content = re.sub(r'from backend\.', 'from ', content)
    content = re.sub(r'import backend\.', 'import ', content)

    with open(filepath, 'w') as f:
        f.write(content)

    print(f"Fixed imports in: {filepath}")

if __name__ == "__main__":
    print("Fixing backend imports...")
    for filepath in files_to_fix:
        fix_imports(filepath)
    print("Import fixes completed!")