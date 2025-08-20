# =========================================================
# File: test_payroll.py
# Purpose: Test payroll endpoints for HR Prototype System
# Target: Windows (local dev) → future Linux/WSL
# Config: All settings pulled from config.json
# Standards: See dev_standards.md
# =========================================================

import pytest
from fastapi.testclient import TestClient
from datetime import date

def test_create_payroll_as_admin(test_client, admin_auth_headers):
    """Test creating payroll record as admin/HR"""
    payroll_data = {
        "employee_id": 1,
        "pay_date": "2025-01-15",
        "pay_period": "2025-01-01 to 2025-01-15",
        "gross_pay": 3000.00,
        "deductions": 300.00,
        "net_pay": 2700.00
    }
    response = test_client.post("/payroll", json=payroll_data, headers=admin_auth_headers)
    assert response.status_code == 200
    assert "id" in response.json()
    assert response.json()["gross_pay"] == payroll_data["gross_pay"]

def test_create_payroll_as_employee_unauthorized(test_client, auth_headers):
    """Test that employees cannot create payroll records"""
    payroll_data = {
        "employee_id": 1,
        "pay_date": "2025-01-15",
        "pay_period": "2025-01-01 to 2025-01-15",
        "gross_pay": 3000.00,
        "deductions": 300.00,
        "net_pay": 2700.00
    }
    response = test_client.post("/payroll", json=payroll_data, headers=auth_headers)
    assert response.status_code == 403

def test_list_payroll_as_employee(test_client, auth_headers):
    """Test listing payroll records as employee"""
    response = test_client.get("/payroll", headers=auth_headers)
    assert response.status_code == 200
    assert isinstance(response.json(), list)

def test_list_payroll_as_admin(test_client, admin_auth_headers):
    """Test listing all payroll records as admin"""
    response = test_client.get("/payroll", headers=admin_auth_headers)
    assert response.status_code == 200
    assert isinstance(response.json(), list)

def test_access_payroll_without_auth(test_client):
    """Test accessing payroll endpoints without authentication"""
    response = test_client.get("/payroll")
    assert response.status_code == 401