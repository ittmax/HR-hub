# =========================================================
# File: test_compliance.py
# Purpose: Test compliance endpoints for HR Prototype System
# Target: Windows (local dev) → future Linux/WSL
# Config: All settings pulled from config.json
# Standards: See dev_standards.md
# =========================================================

import pytest
from fastapi.testclient import TestClient
import io

def test_upload_compliance_doc_as_admin(test_client, admin_auth_headers):
    """Test uploading compliance document as admin/HR"""
    file_content = b"Test compliance document content"
    file = io.BytesIO(file_content)
    files = {"file": ("test_doc.pdf", file, "application/pdf")}

    response = test_client.post("/compliance/upload", files=files, headers=admin_auth_headers)
    assert response.status_code == 200
    assert "id" in response.json()
    assert response.json()["filename"] == "test_doc.pdf"

def test_upload_compliance_doc_as_employee_unauthorized(test_client, auth_headers):
    """Test that employees cannot upload compliance documents"""
    file_content = b"Test compliance document content"
    file = io.BytesIO(file_content)
    files = {"file": ("test_doc.pdf", file, "application/pdf")}

    response = test_client.post("/compliance/upload", files=files, headers=auth_headers)
    assert response.status_code == 403

def test_list_compliance_docs(test_client, admin_auth_headers):
    """Test listing compliance documents"""
    response = test_client.get("/compliance", headers=admin_auth_headers)
    assert response.status_code == 200
    assert isinstance(response.json(), list)

def test_acknowledge_compliance_doc(test_client, auth_headers, admin_auth_headers):
    """Test acknowledging a compliance document"""
    # First, create a document as admin
    file_content = b"Test compliance document content"
    file = io.BytesIO(file_content)
    files = {"file": ("test_doc.pdf", file, "application/pdf")}

    upload_response = test_client.post("/compliance/upload", files=files, headers=admin_auth_headers)
    doc_id = upload_response.json()["id"]

    # Now acknowledge as employee
    response = test_client.post(f"/compliance/ack/{doc_id}", headers=auth_headers)
    assert response.status_code == 200
    assert "id" in response.json()

def test_access_compliance_without_auth(test_client):
    """Test accessing compliance endpoints without authentication"""
    response = test_client.get("/compliance")
    assert response.status_code == 401