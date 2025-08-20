# =========================================================
# File: models.py
# Purpose: Pydantic models for API request/response validation
# Target: Windows (local dev) → future Linux/WSL
# Config: All settings pulled from config.json
# Standards: See dev_standards.md
# =========================================================

# ==============================
# Setup Block
# ==============================
from datetime import datetime
from typing import Optional, List
from pydantic import BaseModel, EmailStr, Field
from hr_logging import log_info, log_error

# ==============================
# Main Logic Block
# ==============================

# Employee models
class EmployeeBase(BaseModel):
    """Base employee model with common fields."""
    name: str = Field(..., min_length=1, max_length=100)
    email: EmailStr
    phone: Optional[str] = Field(None, max_length=20)
    position_id: int = Field(..., gt=0)
    is_active: bool = True

class EmployeeCreate(EmployeeBase):
    """Model for creating a new employee."""
    hire_date: Optional[datetime] = Field(default_factory=datetime.now)

class EmployeeUpdate(BaseModel):
    """Model for updating an existing employee."""
    name: Optional[str] = Field(None, min_length=1, max_length=100)
    email: Optional[EmailStr] = None
    phone: Optional[str] = Field(None, max_length=20)
    position_id: Optional[int] = Field(None, gt=0)
    is_active: Optional[bool] = None

class EmployeeResponse(EmployeeBase):
    """Model for employee response data."""
    id: int
    hire_date: datetime
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True

class EmployeeList(BaseModel):
    """Model for paginated employee list response."""
    employees: List[EmployeeResponse]
    total: int
    page: int
    page_size: int

# Position models
class PositionBase(BaseModel):
    """Base position model with common fields."""
    title: str = Field(..., min_length=1, max_length=100)
    description: Optional[str] = Field(None, max_length=500)
    department: str = Field(..., min_length=1, max_length=100)
    salary_min: Optional[float] = Field(None, ge=0)
    salary_max: Optional[float] = Field(None, ge=0)

class PositionCreate(PositionBase):
    """Model for creating a new position."""
    pass

class PositionUpdate(BaseModel):
    """Model for updating an existing position."""
    title: Optional[str] = Field(None, min_length=1, max_length=100)
    description: Optional[str] = Field(None, max_length=500)
    department: Optional[str] = Field(None, min_length=1, max_length=100)
    salary_min: Optional[float] = Field(None, ge=0)
    salary_max: Optional[float] = Field(None, ge=0)

class PositionResponse(PositionBase):
    """Model for position response data."""
    id: int
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True

# Absence models
class AbsenceBase(BaseModel):
    """Base absence model with common fields."""
    employee_id: int = Field(..., gt=0)
    start_date: datetime
    end_date: datetime
    reason: str = Field(..., min_length=1, max_length=500)
    absence_type: str = Field(..., pattern='^(vacation|sick|personal|other)$')

class AbsenceCreate(AbsenceBase):
    """Model for creating a new absence request."""
    status: str = "pending"

class AbsenceUpdate(BaseModel):
    """Model for updating an existing absence."""
    start_date: Optional[datetime] = None
    end_date: Optional[datetime] = None
    reason: Optional[str] = Field(None, min_length=1, max_length=500)
    absence_type: Optional[str] = Field(None, pattern='^(vacation|sick|personal|other)$')
    status: Optional[str] = Field(None, pattern='^(pending|approved|rejected)$')

class AbsenceResponse(AbsenceBase):
    """Model for absence response data."""
    id: int
    status: str
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True

# Application models
class ApplicationBase(BaseModel):
    """Base application model with common fields."""
    employee_id: int = Field(..., gt=0)
    position_id: int = Field(..., gt=0)
    application_date: datetime = Field(default_factory=datetime.now)
    cover_letter: Optional[str] = Field(None, max_length=2000)
    resume_url: Optional[str] = Field(None, max_length=500)

class ApplicationCreate(ApplicationBase):
    """Model for creating a new application."""
    status: str = "pending"

class ApplicationUpdate(BaseModel):
    """Model for updating an existing application."""
    cover_letter: Optional[str] = Field(None, max_length=2000)
    resume_url: Optional[str] = Field(None, max_length=500)
    status: Optional[str] = Field(None, pattern='^(pending|reviewing|accepted|rejected)$')

class ApplicationResponse(ApplicationBase):
    """Model for application response data."""
    id: int
    status: str
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True

# Performance Review models
class PerformanceReviewBase(BaseModel):
    """Base performance review model with common fields."""
    employee_id: int = Field(..., gt=0)
    reviewer_id: int = Field(..., gt=0)
    rating: int = Field(..., ge=1, le=5)
    comments: Optional[str] = Field(None, max_length=2000)
    goals: Optional[str] = Field(None, max_length=2000)

class PerformanceReviewCreate(PerformanceReviewBase):
    """Model for creating a new performance review."""
    pass

class PerformanceReviewUpdate(BaseModel):
    """Model for updating an existing performance review."""
    rating: Optional[int] = Field(None, ge=1, le=5)
    comments: Optional[str] = Field(None, max_length=2000)
    goals: Optional[str] = Field(None, max_length=2000)

class PerformanceReviewResponse(PerformanceReviewBase):
    """Model for performance review response data."""
    id: int
    review_date: datetime
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True

class PerformanceReview(PerformanceReviewBase):
    """Complete performance review model."""
    pass

# Time-Off Request models
from datetime import date

class TimeOffRequestBase(BaseModel):
    """Base time-off request model with common fields."""
    employee_id: int = Field(..., gt=0)
    start_date: date
    end_date: date
    reason: str = Field(..., min_length=1, max_length=500)
    status: str = Field(default="pending", pattern='^(pending|approved|denied)$')

class TimeOffRequestCreate(TimeOffRequestBase):
    """Model for creating a new time-off request."""
    pass

class TimeOffRequestUpdate(BaseModel):
    """Model for updating an existing time-off request."""
    status: str = Field(..., pattern='^(approved|denied)$')

class TimeOffRequestResponse(TimeOffRequestBase):
    """Model for time-off request response data."""
    id: int
    status: str
    approver_id: Optional[int] = None
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True

class TimeOffRequest(TimeOffRequestBase):
    """Complete time-off request model."""
    pass

# Payroll Record models
class PayrollRecordBase(BaseModel):
    """Base payroll record model with common fields."""
    employee_id: int = Field(..., gt=0)
    pay_date: date
    pay_period: str = Field(..., min_length=1, max_length=100)
    gross_pay: float = Field(..., ge=0)
    deductions: float = Field(..., ge=0)
    net_pay: float = Field(..., ge=0)

class PayrollRecordCreate(PayrollRecordBase):
    """Model for creating a new payroll record."""
    pass

class PayrollRecordResponse(PayrollRecordBase):
    """Model for payroll record response data."""
    id: int
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True

class PayrollRecord(PayrollRecordBase):
    """Complete payroll record model."""
    pass

# Compliance Document models
class ComplianceDocBase(BaseModel):
    """Base compliance document model with common fields."""
    filename: str
    uploaded_by: int = Field(..., gt=0)
    upload_date: datetime

class ComplianceDocCreate(ComplianceDocBase):
    """Model for creating a new compliance document."""
    pass

class ComplianceDocResponse(ComplianceDocBase):
    """Model for compliance document response data."""
    id: int
    class Config:
        from_attributes = True

class ComplianceDoc(ComplianceDocBase):
    """Complete compliance document model."""
    pass

class ComplianceAckBase(BaseModel):
    """Base compliance acknowledgment model with common fields."""
    doc_id: int = Field(..., gt=0)
    user_id: int = Field(..., gt=0)
    ack_date: datetime

class ComplianceAckCreate(ComplianceAckBase):
    """Model for creating a new compliance acknowledgment."""
    pass

class ComplianceAckResponse(ComplianceAckBase):
    """Model for compliance acknowledgment response data."""
    id: int
    class Config:
        from_attributes = True

class ComplianceAck(ComplianceAckBase):
    """Complete compliance acknowledgment model."""
    pass

# Benefits models
class BenefitBase(BaseModel):
    """Base benefit model with common fields."""
    name: str
    description: str
    effective_date: datetime

class BenefitCreate(BenefitBase):
    """Model for creating a new benefit."""
    pass

class BenefitResponse(BenefitBase):
    """Model for benefit response data."""
    id: int
    class Config:
        from_attributes = True

class Benefit(BenefitBase):
    """Complete benefit model."""
    pass

class BenefitEnrollmentBase(BaseModel):
    """Base benefit enrollment model with common fields."""
    benefit_id: int = Field(..., gt=0)
    user_id: int = Field(..., gt=0)
    enroll_date: datetime

class BenefitEnrollmentCreate(BenefitEnrollmentBase):
    """Model for creating a new benefit enrollment."""
    pass

class BenefitEnrollmentResponse(BenefitEnrollmentBase):
    """Model for benefit enrollment response data."""
    id: int
    class Config:
        from_attributes = True

class BenefitEnrollment(BenefitEnrollmentBase):
    """Complete benefit enrollment model."""
    pass

# Benefits models
class BenefitBase(BaseModel):
    """Base benefit model with common fields."""
    name: str
    description: str
    effective_date: datetime

class BenefitCreate(BenefitBase):
    """Model for creating a new benefit."""
    pass

class BenefitResponse(BenefitBase):
    """Model for benefit response data."""
    id: int
    class Config:
        from_attributes = True

class BenefitEnrollmentBase(BaseModel):
    """Base benefit enrollment model with common fields."""
    benefit_id: int = Field(..., gt=0)
    user_id: int = Field(..., gt=0)
    enroll_date: datetime

class BenefitEnrollmentCreate(BenefitEnrollmentBase):
    """Model for creating a new benefit enrollment."""
    pass

class BenefitEnrollmentResponse(BenefitEnrollmentBase):
    """Model for benefit enrollment response data."""
    id: int
    class Config:
        from_attributes = True

# ==============================
# Finalization Block
# ==============================

# Models are automatically available for import
# No cleanup needed for this module