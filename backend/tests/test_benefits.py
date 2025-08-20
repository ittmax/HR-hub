# =========================================================
# File: test_benefits.py
# Purpose: Test benefits endpoints for HR Prototype System
# Target: Windows (local dev) → future Linux/WSL
# Config: All settings pulled from config.json
# Standards: See dev_standards.md
# =========================================================

import pytest
from fastapi.testclient import TestClient
from datetime import datetime

def test_create_benefit_as_admin(test_client, admin_auth_headers):
    """Test creating a benefit as admin/HR"""
    benefit_data = {
        "name": "Health Insurance",
        "description": "Comprehensive health coverage",
        "effective_date": "2025-01-01"
    }
    response = test_client.post("/benefits/create", json=benefit_data, headers=admin_auth_headers)
    assert response.status_code == 200
    assert "id" in response.json()
    assert response.json()["name"] == benefit_data["name"]

def test_create_benefit_as_employee_unauthorized(test_client, auth_headers):
    """Test that employees cannot create benefits"""
    benefit_data = {
        "name": "Dental Insurance",
        "description": "Dental coverage",
        "effective_date": "2025-01-01"
    }
    response = test_client.post("/benefits/create", json=benefit_data, headers=auth_headers)
    assert response.status_code == 403

def test_list_benefits(test_client, auth_headers):
    """Test listing available benefits"""
    response = test_client.get("/benefits", headers=auth_headers)
    assert response.status_code == 200
    assert isinstance(response.json(), list)

def test_enroll_in_benefit(test_client, auth_headers, admin_auth_headers):
    """Test enrolling in a benefit"""
    # First create a benefit as admin
    benefit_data = {
        "name": "Vision Insurance",
        "description": "Vision coverage",
        "effective_date": "2025-01-01"
    }
    create_response = test_client.post("/benefits/create", json=benefit_data, headers=admin_auth_headers)
    benefit_id = create_response.json()["id"]

    # Now enroll as employee
    response = test_client.post(f"/benefits/enroll/{benefit_id}", headers=auth_headers)
    assert response.status_code == 200
    assert "id" in response.json()

def test_access_benefits_without_auth(test_client):
    """Test accessing benefits endpoints without authentication"""
    response = test_client.get("/benefits")
    assert response.status_code == 401