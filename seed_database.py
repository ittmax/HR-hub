#!/usr/bin/env python3
# =========================================================
# File: seed_database.py
# Purpose: Create sample data for HR Portal testing
# Target: Development setup
# =========================================================

import os
import json
import sys
sys.path.append('./database')
sys.path.append('./backend')

from datetime import datetime, date
from schema import (
    SessionLocal, init_db, Employee, Position, Application,
    Absence, PerformanceReview, TimeOffRequest, PayrollRecord,
    ComplianceDoc, ComplianceAck, Benefit, BenefitEnrollment
)

def seed_database():
    """Populate database with sample HR data."""

    db = SessionLocal()

    try:
        # Sample Positions
        positions = [
            Position(
                title="Software Developer",
                department="Engineering",
                description="Full-stack software development role",
                salary_range="$80,000 - $120,000"
            ),
            Position(
                title="HR Manager",
                department="Human Resources",
                description="Manage employee relations and HR policies",
                salary_range="$70,000 - $90,000"
            ),
            Position(
                title="Project Manager",
                department="Management",
                description="Oversee project delivery and team coordination",
                salary_range="$85,000 - $110,000"
            )
        ]

        for pos in positions:
            db.add(pos)
        db.commit()

        # Sample Employees
        employees = [
            Employee(
                name="John Smith",
                email="john.smith@company.com",
                phone="+1-555-0123",
                position_id=1,  # Software Developer
                is_active=True
            ),
            Employee(
                name="Sarah Johnson",
                email="sarah.johnson@company.com",
                phone="+1-555-0124",
                position_id=2,  # HR Manager
                is_active=True
            ),
            Employee(
                name="Mike Davis",
                email="mike.davis@company.com",
                phone="+1-555-0125",
                position_id=3,  # Project Manager
                is_active=True
            )
        ]

        db.commit()

        # Sample Time-Off Requests
        time_off_requests = [
            TimeOffRequest(
                employee_id=1,  # John Smith
                start_date=datetime(2024, 7, 15),
                end_date=datetime(2024, 7, 20),
                request_type="vacation",
                reason="Summer vacation",
                status="approved"
            ),
            TimeOffRequest(
                employee_id=3,  # Mike Davis
                start_date=datetime(2024, 6, 10),
                end_date=datetime(2024, 6, 12),
                request_type="personal",
                reason="Family emergency",
                status="pending"
            )
        ]

        for tor in time_off_requests:
            db.add(tor)
        db.commit()

        # Sample Payroll Records
        payroll_records = [
            PayrollRecord(
                employee_id=1,  # John Smith
                pay_date=date(2024, 6, 30),
                pay_period="June 2024",
                gross_pay=3500.00,
                deductions=350.00,
                net_pay=3150.00
            ),
            PayrollRecord(
                employee_id=2,  # Sarah Johnson
                pay_date=date(2024, 6, 30),
                pay_period="June 2024",
                gross_pay=3000.00,
                deductions=300.00,
                net_pay=2700.00
            )
        ]

        for pr in payroll_records:
            db.add(pr)
        db.commit()

        # Sample Performance Reviews
        reviews = [
            PerformanceReview(
                employee_id=1,  # John Smith
                reviewer_id=3,  # Mike Davis (his manager)
                rating=4,
                comments="Excellent performance on recent projects",
                goals="Continue excelling in system architecture design",
                review_date=datetime(2024, 6, 15)
            )
        ]

        for review in reviews:
            db.add(review)
        db.commit()

        print("✅ Database seeded successfully with sample data!")
        print("📊 Summary:")
        print(f"   • {len(positions)} positions created")
        print(f"   • {len(employees)} employees created")
        print(f"   • {len(time_off_requests)} time-off requests created")
        print(f"   • {len(payroll_records)} payroll records created")
        print(f"   • {len(reviews)} performance reviews created")

        return True

    except Exception as e:
        print(f"❌ Error seeding database: {str(e)}")
        db.rollback()
        return False

    finally:
        db.close()

if __name__ == "__main__":
    seed_database()