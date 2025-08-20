# =========================================================
# File: payroll.py
# Purpose: Payroll Management API endpoints for CRUD operations on payroll records.
# Target: Windows (local dev) → future Linux/WSL
# Config: All settings pulled from config.json
# Standards: See dev_standards.md
# =========================================================

# ==============================
# Setup Block
# ==============================
# Purpose: Import dependencies, initialize router, load config

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from dependencies import get_db, get_current_user
from models import PayrollRecord
from schemas import PayrollCreate, PayrollOut

# Initialize router for payroll endpoints
router = APIRouter(
    prefix="/payroll",
    tags=["Payroll"],
    responses={404: {"description": "Payroll record not found"}}
)

# ==============================
# Main Logic Block
# ==============================
# Purpose: Define payroll CRUD endpoints with proper authentication and error handling

@router.post("/", response_model=PayrollOut)
def create_payroll(record: PayrollCreate, db: Session = Depends(get_db), user: dict = Depends(get_current_user)):
    """HR/Admin creates a new payroll record for an employee"""
    if user["role"] not in ["admin", "hr"]:
        raise HTTPException(status_code=403, detail="Not authorized")
    db_record = PayrollRecord(**record.dict())
    db.add(db_record)
    db.commit()
    db.refresh(db_record)
    return db_record

@router.get("/", response_model=list[PayrollOut])
def list_payroll(db: Session = Depends(get_db), user: dict = Depends(get_current_user)):
    """Employee views their own records; HR/Admins view all"""
    if user["role"] in ["admin", "hr"]:
        return db.query(PayrollRecord).all()
    return db.query(PayrollRecord).filter(PayrollRecord.employee_id == user["id"]).all()

# ==============================
# Finalization Block
# ==============================
# Purpose: Export router and cleanup

# Router is automatically available for import
# No cleanup needed for this module