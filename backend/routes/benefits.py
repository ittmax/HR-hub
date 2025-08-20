# =========================================================
# File: benefits.py
# Purpose: Benefits Management API endpoints for CRUD operations on benefits and enrollments.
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
from models import Benefit, BenefitEnrollment
from schemas import BenefitOut, BenefitEnrollmentOut, BenefitIn
from datetime import datetime

# Initialize router for benefits endpoints
router = APIRouter(
    prefix="/benefits",
    tags=["Benefits"],
    responses={404: {"description": "Benefit not found"}}
)

# ==============================
# Main Logic Block
# ==============================
# Purpose: Define benefits CRUD endpoints with proper authentication and error handling

@router.post("/create", response_model=BenefitOut)
def create_benefit(data: BenefitIn, db: Session = Depends(get_db), user: dict = Depends(get_current_user)):
    """HR/Admin creates a new benefit"""
    if user["role"] not in ["admin", "hr"]:
        raise HTTPException(status_code=403, detail="Not authorized")
    benefit = Benefit(**data.dict())
    db.add(benefit)
    db.commit()
    db.refresh(benefit)
    return benefit

@router.get("/", response_model=list[BenefitOut])
def list_benefits(db: Session = Depends(get_db), user: dict = Depends(get_current_user)):
    """List all available benefits"""
    return db.query(Benefit).all()

@router.post("/enroll/{benefit_id}", response_model=BenefitEnrollmentOut)
def enroll_benefit(benefit_id: int, db: Session = Depends(get_db), user: dict = Depends(get_current_user)):
    """Employee enrolls in a benefit"""
    if user["role"] not in ["employee", "manager", "hr", "admin"]:
        raise HTTPException(status_code=403, detail="Not authorized")
    enrollment = BenefitEnrollment(benefit_id=benefit_id, user_id=user["id"], enroll_date=datetime.utcnow())
    db.add(enrollment)
    db.commit()
    db.refresh(enrollment)
    return enrollment

# ==============================
# Finalization Block
# ==============================
# Purpose: Export router and cleanup

# Router is automatically available for import
# No cleanup needed for this module