# =========================================================
# File: test_auth.py
# Purpose: Test authentication endpoints for HR Prototype System
# Target: Windows (local dev) → future Linux/WSL
# Config: All settings pulled from config.json
# Standards: See dev_standards.md
# =========================================================

import pytest
from fastapi.testclient import TestClient

def test_login_success(test_client):
    """Test successful login with valid credentials"""
    login_data = {
        "username": "testuser",
        "password": "testpass"  # This would need to be adjusted based on your auth system
    }
    response = test_client.post("/login", json=login_data)
    assert response.status_code == 200
    assert "access_token" in response.json()
    assert response.json()["token_type"] == "bearer"

def test_login_invalid_credentials(test_client):
    """Test login failure with invalid credentials"""
    login_data = {
        "username": "invalid",
        "password": "invalid"
    }
    response = test_client.post("/login", json=login_data)
    assert response.status_code == 401

def test_login_missing_fields(test_client):
    """Test login with missing required fields"""
    response = test_client.post("/login", json={})
    assert response.status_code == 422  # Unprocessable Entity

def test_protected_endpoint_without_token(test_client):
    """Test accessing protected endpoint without JWT token"""
    response = test_client.get("/employees")
    assert response.status_code == 401

def test_protected_endpoint_with_valid_token(test_client, auth_headers):
    """Test accessing protected endpoint with valid JWT token"""
    response = test_client.get("/employees", headers=auth_headers)
    # Should return 200 if user has proper permissions
    assert response.status_code in [200, 403]  # 200 for success, 403 for insufficient permissions