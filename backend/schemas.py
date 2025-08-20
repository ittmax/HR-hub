# =========================================================
# File: schemas.py
# Purpose: Pydantic schemas for data validation in the HR Prototype System.
# Target: Windows (local dev) → future Linux/WSL
# Config: All settings pulled from config.json
# Standards: See dev_standards.md
# =========================================================

# ==============================
# Setup Block
# ==============================
# Purpose: Import dependencies for schemas

from pydantic import BaseModel
from typing import Optional

# ==============================
# Main Logic Block
# ==============================
# Purpose: Define Pydantic models for API request/response validation

# ===============================================
# Performance Review Schemas
# ===============================================
from datetime import datetime

class PerformanceReviewCreate(BaseModel):
    employee_id: int
    reviewer_id: int
    rating: int
    comments: Optional[str] = None
    goals: Optional[str] = None

class PerformanceReviewUpdate(BaseModel):
    rating: Optional[int] = None
    comments: Optional[str] = None
    goals: Optional[str] = None

class PerformanceReviewOut(BaseModel):
    id: int
    employee_id: int
    reviewer_id: int
    review_date: datetime
    rating: int
    comments: Optional[str] = None
    goals: Optional[str] = None
    created_at: datetime
    updated_at: datetime

    class Config:
        orm_mode = True

# ===============================================
# Time-Off Schemas
# ===============================================
from datetime import date, datetime

class TimeOffCreate(BaseModel):
    employee_id: int
    start_date: datetime
    end_date: datetime
    request_type: str  # 'vacation', 'sick', 'personal', 'other'
    reason: Optional[str] = None

class TimeOffUpdate(BaseModel):
    status: Optional[str] = None  # 'approved', 'denied'
    approver_id: Optional[int] = None

class TimeOffOut(BaseModel):
    id: int
    employee_id: int
    start_date: datetime
    end_date: datetime
    request_type: str
    reason: Optional[str] = None
    status: str
    approver_id: Optional[int] = None
    created_at: datetime
    updated_at: datetime
    class Config:
        from_attributes = True

# ===============================================
# Payroll Schemas
# ===============================================
from datetime import date

class PayrollCreate(BaseModel):
    employee_id: int
    pay_date: date
    pay_period: str
    gross_pay: float
    deductions: float
    net_pay: float

class PayrollOut(BaseModel):
    id: int
    employee_id: int
    pay_date: date
    pay_period: str
    gross_pay: float
    deductions: float
    net_pay: float
    class Config:
        orm_mode = True

# ===============================================
# Compliance Schemas
# ===============================================
from datetime import datetime

class ComplianceDocOut(BaseModel):
    id: int
    filename: str
    uploaded_by: int
    upload_date: datetime
    class Config:
        orm_mode = True

class ComplianceAckOut(BaseModel):
    id: int
    doc_id: int
    user_id: int
    ack_date: datetime
    class Config:
        orm_mode = True

# ===============================================
# Benefits Schemas
# ===============================================
from datetime import datetime

class BenefitIn(BaseModel):
    name: str
    description: str
    effective_date: datetime

class BenefitOut(BaseModel):
    id: int
    name: str
    description: str
    effective_date: datetime
    class Config:
        orm_mode = True

class BenefitEnrollmentOut(BaseModel):
    id: int
    benefit_id: int
    user_id: int
    enroll_date: datetime
    class Config:
        orm_mode = True

# ===============================================
# Benefits Schemas
# ===============================================
from datetime import datetime

class BenefitIn(BaseModel):
    name: str
    description: str
    effective_date: datetime

class BenefitOut(BaseModel):
    id: int
    name: str
    description: str
    effective_date: datetime
    class Config:
        orm_mode = True

class BenefitEnrollmentOut(BaseModel):
    id: int
    benefit_id: int
    user_id: int
    enroll_date: datetime
    class Config:
        orm_mode = True

# ==============================
# Finalization Block
# ==============================
# Purpose: Export schemas for use in other modules

# Schemas are automatically available for import
# No cleanup needed for this module