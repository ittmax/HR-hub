# =========================================================
# File: test_analytics.py
# Purpose: Test analytics endpoints for HR Prototype System
# Target: Windows (local dev) → future Linux/WSL
# Config: All settings pulled from config.json
# Standards: See dev_standards.md
# =========================================================

import pytest
from fastapi.testclient import TestClient

def test_dashboard_summary_as_admin(test_client, admin_auth_headers):
    """Test dashboard summary as admin"""
    response = test_client.get("/analytics/dashboard/summary", headers=admin_auth_headers)
    assert response.status_code == 200
    data = response.json()
    assert "total_employees" in data
    assert "pending_time_off_requests" in data
    assert "pending_performance_reviews" in data
    assert "active_benefits" in data

def test_dashboard_summary_as_employee_unauthorized(test_client, auth_headers):
    """Test that employees cannot access dashboard summary"""
    response = test_client.get("/analytics/dashboard/summary", headers=auth_headers)
    assert response.status_code == 403

def test_time_off_trends_as_manager(test_client, admin_auth_headers):
    """Test time-off trends as manager/admin"""
    response = test_client.get("/analytics/timeoff/trends", headers=admin_auth_headers)
    assert response.status_code == 200
    data = response.json()
    assert "approved" in data
    assert "denied" in data
    assert "pending" in data
    assert isinstance(data["approved"], int)
    assert isinstance(data["denied"], int)
    assert isinstance(data["pending"], int)

def test_payroll_summary_as_hr(test_client, admin_auth_headers):
    """Test payroll summary as HR/admin"""
    response = test_client.get("/analytics/payroll/summary", headers=admin_auth_headers)
    assert response.status_code == 200
    data = response.json()
    assert "total_gross_pay" in data
    assert "total_deductions" in data
    assert "total_net_pay" in data
    assert "payroll_records" in data

def test_compliance_status_as_admin(test_client, admin_auth_headers):
    """Test compliance status as admin"""
    response = test_client.get("/analytics/compliance/status", headers=admin_auth_headers)
    assert response.status_code == 200
    data = response.json()
    assert "total_documents" in data
    assert "total_acknowledgments" in data
    assert "unique_users_acknowledged" in data

def test_benefits_enrollment_as_manager(test_client, admin_auth_headers):
    """Test benefits enrollment stats as manager/admin"""
    response = test_client.get("/analytics/benefits/enrollment", headers=admin_auth_headers)
    assert response.status_code == 200
    data = response.json()
    assert "total_benefits_offered" in data
    assert "total_enrollments" in data

def test_analytics_without_auth(test_client):
    """Test accessing analytics without authentication"""
    response = test_client.get("/analytics/dashboard/summary")
    assert response.status_code == 401