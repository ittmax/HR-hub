# =========================================================
# File: time_off.py
# Purpose: API routes for time-off requests in HR Prototype System
# Target: Windows (local dev) → future Linux/WSL
# Config: All settings pulled from config.json
# Standards: See dev_standards.md
# =========================================================

# ==============================
# Setup Block
# ==============================
# Purpose: Import dependencies and setup FastAPI router

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from datetime import datetime

from dependencies import get_db
from database.schema import TimeOffRequest
from models import TimeOffRequestCreate, TimeOffRequestUpdate, TimeOffRequestResponse
from hr_logging import log_info, log_error

router = APIRouter()

# ==============================
# Main Logic Block
# ==============================
# Purpose: Define API endpoints for time-off requests

@router.get("/timeoff", response_model=List[TimeOffRequestResponse])
def get_time_off_requests(
    employee_id: int = None,
    status: str = None,
    db: Session = Depends(get_db)
):
    """Get all time-off requests, optionally filtered by employee or status."""
    try:
        query = db.query(TimeOffRequest)
        if employee_id:
            query = query.filter(TimeOffRequest.employee_id == employee_id)
        if status:
            query = query.filter(TimeOffRequest.status == status)

        requests = query.all()
        log_info(f"Retrieved {len(requests)} time-off requests")
        return requests
    except Exception as e:
        log_error(f"Error retrieving time-off requests: {str(e)}")
        raise HTTPException(status_code=500, detail="Internal server error")

@router.post("/timeoff", response_model=TimeOffRequestResponse)
def create_time_off_request(request: TimeOffRequestCreate, db: Session = Depends(get_db)):
    """Create a new time-off request."""
    try:
        # Validate date range
        if request.start_date >= request.end_date:
            raise HTTPException(status_code=400, detail="End date must be after start date")

        db_request = TimeOffRequest(
            employee_id=request.employee_id,
            start_date=request.start_date,
            end_date=request.end_date,
            request_type=request.request_type,
            reason=request.reason,
            status="pending"
        )
        db.add(db_request)
        db.commit()
        db.refresh(db_request)
        log_info(f"Created time-off request for employee {request.employee_id}")
        return db_request
    except HTTPException:
        raise
    except Exception as e:
        log_error(f"Error creating time-off request: {str(e)}")
        db.rollback()
        raise HTTPException(status_code=500, detail="Internal server error")

@router.get("/timeoff/{request_id}", response_model=TimeOffRequestResponse)
def get_time_off_request(request_id: int, db: Session = Depends(get_db)):
    """Get a specific time-off request by ID."""
    try:
        request = db.query(TimeOffRequest).filter(TimeOffRequest.id == request_id).first()
        if not request:
            raise HTTPException(status_code=404, detail="Time-off request not found")
        return request
    except HTTPException:
        raise
    except Exception as e:
        log_error(f"Error retrieving time-off request {request_id}: {str(e)}")
        raise HTTPException(status_code=500, detail="Internal server error")

@router.put("/timeoff/{request_id}", response_model=TimeOffRequestResponse)
def update_time_off_request(
    request_id: int,
    request_update: TimeOffRequestUpdate,
    db: Session = Depends(get_db)
):
    """Update a time-off request (approve/deny)."""
    try:
        db_request = db.query(TimeOffRequest).filter(TimeOffRequest.id == request_id).first()
        if not db_request:
            raise HTTPException(status_code=404, detail="Time-off request not found")

        update_data = request_update.dict(exclude_unset=True)
        for field, value in update_data.items():
            setattr(db_request, field, value)

        db.commit()
        db.refresh(db_request)
        log_info(f"Updated time-off request {request_id}")
        return db_request
    except HTTPException:
        raise
    except Exception as e:
        log_error(f"Error updating time-off request {request_id}: {str(e)}")
        db.rollback()
        raise HTTPException(status_code=500, detail="Internal server error")

@router.delete("/timeoff/{request_id}")
def delete_time_off_request(request_id: int, db: Session = Depends(get_db)):
    """Delete a time-off request."""
    try:
        db_request = db.query(TimeOffRequest).filter(TimeOffRequest.id == request_id).first()
        if not db_request:
            raise HTTPException(status_code=404, detail="Time-off request not found")

        db.delete(db_request)
        db.commit()
        log_info(f"Deleted time-off request {request_id}")
        return {"message": "Time-off request deleted successfully"}
    except HTTPException:
        raise
    except Exception as e:
        log_error(f"Error deleting time-off request {request_id}: {str(e)}")
        db.rollback()
        raise HTTPException(status_code=500, detail="Internal server error")

# ==============================
# Finalization Block
# ==============================
# Purpose: Export router for use in main app

# Router is automatically available for import
# No cleanup needed for this module