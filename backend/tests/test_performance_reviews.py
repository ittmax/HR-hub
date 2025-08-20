# =========================================================
# File: test_performance_reviews.py
# Purpose: Test performance review endpoints for HR Prototype System
# Target: Windows (local dev) → future Linux/WSL
# Config: All settings pulled from config.json
# Standards: See dev_standards.md
# =========================================================

import pytest
from fastapi.testclient import TestClient

def test_create_review_as_manager(test_client, admin_auth_headers):
    """Test creating a performance review as manager/admin"""
    review_data = {
        "employee_id": 1,
        "review_text": "Excellent performance this quarter"
    }
    response = test_client.post("/reviews", json=review_data, headers=admin_auth_headers)
    assert response.status_code == 200
    assert "id" in response.json()
    assert response.json()["review_text"] == review_data["review_text"]

def test_create_review_as_employee_unauthorized(test_client, auth_headers):
    """Test that employees cannot create reviews"""
    review_data = {
        "employee_id": 1,
        "review_text": "Self review"
    }
    response = test_client.post("/reviews", json=review_data, headers=auth_headers)
    assert response.status_code == 403

def test_list_reviews_as_manager(test_client, admin_auth_headers):
    """Test listing reviews as manager/admin"""
    response = test_client.get("/reviews", headers=admin_auth_headers)
    assert response.status_code == 200
    assert isinstance(response.json(), list)

def test_list_reviews_as_employee(test_client, auth_headers):
    """Test listing reviews as employee (should only see their own)"""
    response = test_client.get("/reviews", headers=auth_headers)
    assert response.status_code == 200
    assert isinstance(response.json(), list)

def test_access_reviews_without_auth(test_client):
    """Test accessing reviews without authentication"""
    response = test_client.get("/reviews")
    assert response.status_code == 401