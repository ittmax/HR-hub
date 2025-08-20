# =========================================================
# File: test_time_off.py
# Purpose: Test time-off endpoints for HR Prototype System
# Target: Windows (local dev) → future Linux/WSL
# Config: All settings pulled from config.json
# Standards: See dev_standards.md
# =========================================================

import pytest
from fastapi.testclient import TestClient
from datetime import date

def test_create_time_off_request(test_client, auth_headers):
    """Test creating a time-off request as employee"""
    request_data = {
        "start_date": "2025-01-15",
        "end_date": "2025-01-16",
        "reason": "Vacation"
    }
    response = test_client.post("/timeoff", json=request_data, headers=auth_headers)
    assert response.status_code == 200
    assert "id" in response.json()
    assert response.json()["reason"] == request_data["reason"]

def test_list_time_off_requests_as_employee(test_client, auth_headers):
    """Test listing time-off requests as employee"""
    response = test_client.get("/timeoff", headers=auth_headers)
    assert response.status_code == 200
    assert isinstance(response.json(), list)

def test_list_time_off_requests_as_manager(test_client, admin_auth_headers):
    """Test listing all time-off requests as manager/admin"""
    response = test_client.get("/timeoff", headers=admin_auth_headers)
    assert response.status_code == 200
    assert isinstance(response.json(), list)

def test_update_time_off_request_status(test_client, auth_headers, admin_auth_headers):
    """Test updating time-off request status as manager/admin"""
    # First create a request
    request_data = {
        "start_date": "2025-02-01",
        "end_date": "2025-02-05",
        "reason": "Personal time"
    }
    create_response = test_client.post("/timeoff", json=request_data, headers=auth_headers)
    request_id = create_response.json()["id"]

    # Now update status
    update_data = {"status": "approved"}
    response = test_client.put(f"/timeoff/{request_id}", json=update_data, headers=admin_auth_headers)
    assert response.status_code == 200
    assert response.json()["status"] == "approved"

def test_access_time_off_without_auth(test_client):
    """Test accessing time-off endpoints without authentication"""
    response = test_client.get("/timeoff")
    assert response.status_code == 401