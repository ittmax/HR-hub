# =========================================================
# File: performance_reviews.py
# Purpose: API routes for performance reviews in HR Prototype System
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
from database.schema import PerformanceReview
from models import PerformanceReviewCreate, PerformanceReviewUpdate, PerformanceReviewResponse
from hr_logging import log_info, log_error

router = APIRouter()

# ==============================
# Main Logic Block
# ==============================
# Purpose: Define API endpoints for performance reviews

@router.get("/reviews", response_model=List[PerformanceReviewResponse])
def get_performance_reviews(
    employee_id: int = None,
    reviewer_id: int = None,
    db: Session = Depends(get_db)
):
    """Get all performance reviews, optionally filtered by employee or reviewer."""
    try:
        query = db.query(PerformanceReview)
        if employee_id:
            query = query.filter(PerformanceReview.employee_id == employee_id)
        if reviewer_id:
            query = query.filter(PerformanceReview.reviewer_id == reviewer_id)

        reviews = query.all()
        log_info(f"Retrieved {len(reviews)} performance reviews")
        return reviews
    except Exception as e:
        log_error(f"Error retrieving performance reviews: {str(e)}")
        raise HTTPException(status_code=500, detail="Internal server error")

@router.post("/reviews", response_model=PerformanceReviewResponse)
def create_performance_review(review: PerformanceReviewCreate, db: Session = Depends(get_db)):
    """Create a new performance review."""
    try:
        db_review = PerformanceReview(
            employee_id=review.employee_id,
            reviewer_id=review.reviewer_id,
            rating=review.rating,
            comments=review.comments,
            goals=review.goals,
            review_date=datetime.utcnow()
        )
        db.add(db_review)
        db.commit()
        db.refresh(db_review)
        log_info(f"Created performance review for employee {review.employee_id}")
        return db_review
    except Exception as e:
        log_error(f"Error creating performance review: {str(e)}")
        db.rollback()
        raise HTTPException(status_code=500, detail="Internal server error")

@router.get("/reviews/{review_id}", response_model=PerformanceReviewResponse)
def get_performance_review(review_id: int, db: Session = Depends(get_db)):
    """Get a specific performance review by ID."""
    try:
        review = db.query(PerformanceReview).filter(PerformanceReview.id == review_id).first()
        if not review:
            raise HTTPException(status_code=404, detail="Performance review not found")
        return review
    except HTTPException:
        raise
    except Exception as e:
        log_error(f"Error retrieving performance review {review_id}: {str(e)}")
        raise HTTPException(status_code=500, detail="Internal server error")

@router.put("/reviews/{review_id}", response_model=PerformanceReviewResponse)
def update_performance_review(
    review_id: int,
    review_update: PerformanceReviewUpdate,
    db: Session = Depends(get_db)
):
    """Update a performance review."""
    try:
        db_review = db.query(PerformanceReview).filter(PerformanceReview.id == review_id).first()
        if not db_review:
            raise HTTPException(status_code=404, detail="Performance review not found")

        update_data = review_update.dict(exclude_unset=True)
        for field, value in update_data.items():
            setattr(db_review, field, value)

        db.commit()
        db.refresh(db_review)
        log_info(f"Updated performance review {review_id}")
        return db_review
    except HTTPException:
        raise
    except Exception as e:
        log_error(f"Error updating performance review {review_id}: {str(e)}")
        db.rollback()
        raise HTTPException(status_code=500, detail="Internal server error")

@router.delete("/reviews/{review_id}")
def delete_performance_review(review_id: int, db: Session = Depends(get_db)):
    """Delete a performance review."""
    try:
        db_review = db.query(PerformanceReview).filter(PerformanceReview.id == review_id).first()
        if not db_review:
            raise HTTPException(status_code=404, detail="Performance review not found")

        db.delete(db_review)
        db.commit()
        log_info(f"Deleted performance review {review_id}")
        return {"message": "Performance review deleted successfully"}
    except HTTPException:
        raise
    except Exception as e:
        log_error(f"Error deleting performance review {review_id}: {str(e)}")
        db.rollback()
        raise HTTPException(status_code=500, detail="Internal server error")

# ==============================
# Finalization Block
# ==============================
# Purpose: Export router for use in main app

# Router is automatically available for import
# No cleanup needed for this module