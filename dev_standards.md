# =========================================================
# File: dev_standards.md
# Purpose: Defines mandatory development standards for the HR Prototype project, including file structure, segmentation, documentation, and coding practices.
# Target: Windows (local dev) → future Linux/WSL
# Config: All settings pulled from config.json
# Standards: See dev_standards.md
# =========================================================

# Development Standards — HR Prototype

## Purpose
This document defines the **mandatory development standards** for all code in this project.
Every file, script, or component must comply. No exceptions.

---

## 1. File Header Block
Every file must start with:

```
# =========================================================
# File: <filename>
# Purpose: <summary of purpose and features>
# Target: Windows (local dev) → future Linux/WSL
# Config: All settings pulled from config.json
# Standards: See dev_standards.md
# =========================================================
```

---

## 2. Segmentation
Each file must be broken into **three mandatory segments**:

```
# ==============================
# Setup Block
# ==============================
# - Imports, dependencies, config loading
# - Environment checks
# - Logging setup

# ==============================
# Main Logic Block
# ==============================
# - Core business logic
# - Step-by-step execution
# - Inline comments for every function and critical line

# ==============================
# Finalization Block
# ==============================
# - Cleanup (close DB sessions, file handles)
# - Summary logs
# - Exit handling
```

---

## 3. Documentation
- Every function must include a **docstring** explaining:
  - Purpose
  - Parameters
  - Returns
- Inline comments must exist for all critical logic.
- All database schemas must be documented in `schema.md`.

---

## 4. Configurability
- All runtime settings (DB type, DB path, server port, log path, auth mode) must be pulled from `config.json`.
- No hard-coded values allowed in code files.
- Defaults can be set, but must be overrideable in config.

---

## 5. Logging
- Use centralized logging (`logging.py`) for all modules.
- Logs must be written to `./logs/` directory.
- Errors must be caught and logged with explicit failure messages.

---

## 6. Cross-File Consistency
- All files must reference this standards document in their header block.
- Naming convention:
  - `lowercase_with_underscores.py` for Python files
  - `lowercase-with-dashes.md` for documentation files
  - `PascalCase` for React components
  - `UPPER_CASE` for constants

---

## 7. Documentation Files
- `README.md` → Install/run instructions
- `config_guide.md` → Explanation of all config options
- `api_endpoints.md` → API endpoint documentation
- `schema.md` → Database schema documentation
- `workflows.md` → HR workflow explanations

---

## 8. Code Quality Standards

### Python Standards
- Use type hints for function parameters and return values
- Follow PEP 8 style guidelines
- Use f-strings for string formatting
- Handle exceptions appropriately with specific error messages

### JavaScript/React Standards
- Use ES6+ features
- Implement proper error boundaries
- Use functional components with hooks
- Follow consistent naming conventions

### Database Standards
- Use SQLAlchemy for ORM
- Include audit fields (created_at, updated_at)
- Implement proper foreign key relationships
- Add appropriate indexes for performance

### Security Standards
- Never commit secrets to version control
- Use environment variables for sensitive data
- Implement proper authentication and authorization
- Validate all user inputs

---

## 9. File Structure Standards

### Backend Structure
```
backend/
├── main.py              # Main FastAPI application
├── db_utils.py          # Database utilities
├── logging.py           # Centralized logging
├── onboarding.py        # Onboarding workflow
├── absence_flow.py      # Absence workflow
└── auth.py             # Authentication utilities (future)
```

### Frontend Structure
```
frontend/
├── index.jsx           # Main React application
└── help.js             # Help system
```

### Database Structure
```
database/
└── schema.py           # SQLAlchemy models
```

### Documentation Structure
```
docs/
├── README.md           # Installation and usage
├── config_guide.md     # Configuration options
├── api_endpoints.md    # API documentation
├── schema.md           # Database schema
├── workflows.md        # Business workflows
└── dev_standards.md    # This file
```

---

## 10. Testing Standards
- Write unit tests for all utility functions
- Test API endpoints for expected responses
- Validate configuration loading
- Test error handling scenarios

---

## 11. Performance Standards
- Implement database connection pooling
- Use efficient queries and avoid N+1 problems
- Implement caching where appropriate
- Monitor and optimize API response times

---

## Enforcement
If a file does not:
1. Contain a proper header block,
2. Contain segmented blocks,
3. Reference this document,
4. Follow the established coding standards,

...it must be rewritten before merging.

---

## Compliance Checklist
Use this checklist when reviewing code:

- [ ] File has proper header block
- [ ] Code is properly segmented
- [ ] Functions have docstrings
- [ ] Inline comments exist for critical logic
- [ ] Configuration is pulled from config.json
- [ ] No hard-coded values
- [ ] Proper error handling and logging
- [ ] Follows naming conventions
- [ ] Security best practices followed

---

# End of Standards
