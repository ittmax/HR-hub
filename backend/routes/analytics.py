# =========================================================
# File: analytics.py
# Purpose: Analytics and reporting endpoints for HR data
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
from sqlalchemy import func, extract
from dependencies import get_db, get_current_user
from models import (
    PerformanceReview, TimeOffRequest, PayrollRecord,
    ComplianceDoc, ComplianceAck, Benefit, BenefitEnrollment
)

# Initialize router for analytics endpoints
router = APIRouter(
    prefix="/analytics",
    tags=["Analytics"],
    responses={404: {"description": "Analytics data not found"}}
)

# ==============================
# Main Logic Block
# ==============================
# Purpose: Define analytics endpoints with proper authentication and error handling

@router.get("/dashboard/summary")
def get_dashboard_summary(db: Session = Depends(get_db), user: dict = Depends(get_current_user)):
    """Get overall dashboard summary statistics"""
    if user["role"] not in ["admin", "hr", "manager"]:
        raise HTTPException(status_code=403, detail="Not authorized")

    # Basic counts
    total_employees = db.query(func.count(func.distinct(PayrollRecord.employee_id))).scalar() or 0
    pending_time_off = db.query(TimeOffRequest).filter(TimeOffRequest.status == "pending").count()
    pending_reviews = db.query(PerformanceReview).filter(PerformanceReview.manager_feedback.is_(None)).count()
    active_benefits = db.query(Benefit).count()

    return {
        "total_employees": total_employees,
        "pending_time_off_requests": pending_time_off,
        "pending_performance_reviews": pending_reviews,
        "active_benefits": active_benefits
    }

@router.get("/timeoff/trends")
def get_time_off_trends(db: Session = Depends(get_db), user: dict = Depends(get_current_user)):
    """Get time-off request trends by status"""
    if user["role"] not in ["admin", "hr", "manager"]:
        raise HTTPException(status_code=403, detail="Not authorized")

    approved = db.query(TimeOffRequest).filter(TimeOffRequest.status == "approved").count()
    denied = db.query(TimeOffRequest).filter(TimeOffRequest.status == "denied").count()
    pending = db.query(TimeOffRequest).filter(TimeOffRequest.status == "pending").count()

    return {
        "approved": approved,
        "denied": denied,
        "pending": pending
    }

@router.get("/payroll/summary")
def get_payroll_summary(db: Session = Depends(get_db), user: dict = Depends(get_current_user)):
    """Get payroll summary statistics"""
    if user["role"] not in ["admin", "hr"]:
        raise HTTPException(status_code=403, detail="Not authorized")

    total_gross = db.query(func.sum(PayrollRecord.gross_pay)).scalar() or 0
    total_deductions = db.query(func.sum(PayrollRecord.deductions)).scalar() or 0
    total_net = db.query(func.sum(PayrollRecord.net_pay)).scalar() or 0
    record_count = db.query(PayrollRecord).count()

    return {
        "total_gross_pay": float(total_gross),
        "total_deductions": float(total_deductions),
        "total_net_pay": float(total_net),
        "payroll_records": record_count
    }

@router.get("/compliance/status")
def get_compliance_status(db: Session = Depends(get_db), user: dict = Depends(get_current_user)):
    """Get compliance document and acknowledgment status"""
    if user["role"] not in ["admin", "hr", "manager"]:
        raise HTTPException(status_code=403, detail="Not authorized")

    total_docs = db.query(ComplianceDoc).count()
    total_acks = db.query(ComplianceAck).count()

    # Get unique users who acknowledged documents
    unique_ack_users = db.query(func.count(func.distinct(ComplianceAck.user_id))).scalar() or 0

    return {
        "total_documents": total_docs,
        "total_acknowledgments": total_acks,
        "unique_users_acknowledged": unique_ack_users
    }

@router.get("/benefits/enrollment")
def get_benefits_enrollment(db: Session = Depends(get_db), user: dict = Depends(get_current_user)):
    """Get benefits enrollment statistics"""
    if user["role"] not in ["admin", "hr", "manager"]:
        raise HTTPException(status_code=403, detail="Not authorized")

    total_benefits = db.query(Benefit).count()
    total_enrollments = db.query(BenefitEnrollment).count()

    return {
        "total_benefits_offered": total_benefits,
        "total_enrollments": total_enrollments
    }

# ==============================
# Finalization Block
# ==============================
# Purpose: Export router and cleanup

# Router is automatically available for import
# No cleanup needed for this module