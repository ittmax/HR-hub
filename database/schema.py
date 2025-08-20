# =========================================================
# File: schema.py
# Purpose: Define database schema models for HR Prototype using SQLAlchemy, including Employees, Positions, Applications, Absences, and Evaluations.
# Target: Windows (local dev) → future Linux/WSL
# Config: All settings pulled from config.json (e.g., db_type)
# =========================================================

import json
import os
from datetime import datetime
from sqlalchemy import create_engine, Column, Integer, String, Text, DateTime, ForeignKey, Boolean
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import relationship, sessionmaker
from hr_logging import log_info, log_error  # Import logging utility

# ==============================
# Setup Block
# ==============================
# Purpose: Load config, set up SQLAlchemy engine and base

# Load configuration from config.json
CONFIG_PATH = os.path.join(os.path.dirname(__file__), '..', 'config', 'config.json')
try:
    with open(CONFIG_PATH, 'r') as config_file:
        config = json.load(config_file)
    log_info("Configuration loaded successfully in schema.py")
except Exception as e:
    log_error(f"Failed to load config.json in schema.py: {str(e)}")
    raise

# Extract DB config values
DB_TYPE = config.get('db_type', 'sqlite')
DB_PATH = config.get('db_path', './db/hr_prototype.db')

# Set up SQLAlchemy
Base = declarative_base()

if DB_TYPE == 'sqlite':
    DATABASE_URL = f"sqlite:///{DB_PATH}"
else:
    log_error(f"DB type {DB_TYPE} not yet implemented")
    DATABASE_URL = f"sqlite:///{DB_PATH}"  # Fallback

engine = create_engine(DATABASE_URL, echo=False)
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

# ==============================
# Main Logic Block
# ==============================
# Purpose: Define database models with relationships and audit fields

class Employee(Base):
    """Model for employees in the HR system."""
    __tablename__ = "employees"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, nullable=False)
    email = Column(String, unique=True, nullable=False)
    phone = Column(String)
    position_id = Column(Integer, ForeignKey("positions.id"))
    hire_date = Column(DateTime, default=datetime.utcnow)
    is_active = Column(Boolean, default=True)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    # Relationships
    position = relationship("Position", back_populates="employees")
    absences = relationship("Absence", back_populates="employee")
    evaluations = relationship("Evaluation", back_populates="employee")
    performance_reviews = relationship("PerformanceReview", foreign_keys="PerformanceReview.employee_id")
    reviews_given = relationship("PerformanceReview", foreign_keys="PerformanceReview.reviewer_id")

class Position(Base):
    """Model for job positions in the organization."""
    __tablename__ = "positions"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String, nullable=False)
    department = Column(String, nullable=False)
    description = Column(Text)
    salary_range = Column(String)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    # Relationships
    employees = relationship("Employee", back_populates="position")
    applications = relationship("Application", back_populates="position")

class Application(Base):
    """Model for job applications from candidates."""
    __tablename__ = "applications"

    id = Column(Integer, primary_key=True, index=True)
    candidate_name = Column(String, nullable=False)
    email = Column(String, nullable=False)
    phone = Column(String)
    resume_url = Column(String)
    position_id = Column(Integer, ForeignKey("positions.id"))
    status = Column(String, default="pending")  # pending, approved, rejected
    applied_date = Column(DateTime, default=datetime.utcnow)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    # Relationships
    position = relationship("Position", back_populates="applications")

class Absence(Base):
    """Model for employee absence requests."""
    __tablename__ = "absences"

    id = Column(Integer, primary_key=True, index=True)
    employee_id = Column(Integer, ForeignKey("employees.id"), nullable=False)
    start_date = Column(DateTime, nullable=False)
    end_date = Column(DateTime, nullable=False)
    reason = Column(Text, nullable=False)
    status = Column(String, default="pending")  # pending, approved, rejected
    approved_by = Column(Integer, ForeignKey("employees.id"))
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    # Relationships
    employee = relationship("Employee", back_populates="absences", foreign_keys=[employee_id])
    approver = relationship("Employee", foreign_keys=[approved_by])

class Evaluation(Base):
    """Model for employee performance evaluations."""
    __tablename__ = "evaluations"

    id = Column(Integer, primary_key=True, index=True)
    employee_id = Column(Integer, ForeignKey("employees.id"), nullable=False)
    evaluator_id = Column(Integer, ForeignKey("employees.id"), nullable=False)
    evaluation_date = Column(DateTime, default=datetime.utcnow)
    score = Column(Integer)  # 1-10 scale
    comments = Column(Text)
    goals = Column(Text)  # Future performance goals
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    # Relationships
    employee = relationship("Employee", back_populates="evaluations", foreign_keys=[employee_id])
    evaluator = relationship("Employee", foreign_keys=[evaluator_id])

class PerformanceReview(Base):
    """Model for performance reviews in the HR system."""
    __tablename__ = "performance_reviews"

    id = Column(Integer, primary_key=True, index=True)
    employee_id = Column(Integer, ForeignKey("employees.id"), nullable=False)
    reviewer_id = Column(Integer, ForeignKey("employees.id"), nullable=False)
    review_date = Column(DateTime, default=datetime.utcnow)
    rating = Column(Integer, nullable=False)  # 1-5 scale rating
    comments = Column(Text)
    goals = Column(Text)  # Performance goals and objectives
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    # Relationships
    employee = relationship("Employee", foreign_keys=[employee_id])
    reviewer = relationship("Employee", foreign_keys=[reviewer_id])

class TimeOffRequest(Base):
    """Model for time-off requests in the HR system."""
    __tablename__ = "time_off_requests"

    id = Column(Integer, primary_key=True, index=True)
    employee_id = Column(Integer, ForeignKey("employees.id"), nullable=False)
    start_date = Column(DateTime, nullable=False)
    end_date = Column(DateTime, nullable=False)
    request_type = Column(String(20), nullable=False)  # 'vacation', 'sick', 'personal', 'other'
    reason = Column(Text)
    status = Column(String(20), default="pending")  # 'pending', 'approved', 'denied'
    approver_id = Column(Integer, ForeignKey("employees.id"))
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    # Relationships
    employee = relationship("Employee", foreign_keys=[employee_id])
    approver = relationship("Employee", foreign_keys=[approver_id])

# ==============================
# Finalization Block
# ==============================
# Purpose: Database initialization and cleanup

def init_db():
    """Create all tables in the database."""
    try:
        Base.metadata.create_all(bind=engine)
        log_info("Database tables created successfully")
    except Exception as e:
        log_error(f"Failed to create database tables: {str(e)}")

def get_db():
    """Dependency to get database session."""
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

# Initialize database on import
init_db()