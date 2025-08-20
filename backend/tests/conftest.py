# =========================================================
# File: conftest.py
# Purpose: Shared test configuration and fixtures for HR Prototype System
# Target: Windows (local dev) → future Linux/WSL
# Config: All settings pulled from config.json
# Standards: See dev_standards.md
# =========================================================

import pytest
from fastapi.testclient import TestClient
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from backend.main import app
from backend.models import Base
from backend.dependencies import get_db

# Test database URL (in-memory SQLite for testing)
TEST_DATABASE_URL = "sqlite:///:memory:"

# Create test engine
test_engine = create_engine(TEST_DATABASE_URL, connect_args={"check_same_thread": False})

# Create test session
TestingSessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=test_engine)

# Override dependency to use test database
def override_get_db():
    db = TestingSessionLocal()
    try:
        yield db
    finally:
        db.close()

# Apply override
app.dependency_overrides[get_db] = override_get_db

# Test client
client = TestClient(app)

@pytest.fixture(scope="session", autouse=True)
def setup_database():
    """Create all tables before running tests"""
    Base.metadata.create_all(bind=test_engine)
    yield
    Base.metadata.drop_all(bind=test_engine)

@pytest.fixture
def test_client():
    """Provide test client for tests"""
    return client

@pytest.fixture
def test_db():
    """Provide test database session"""
    db = TestingSessionLocal()
    try:
        yield db
    finally:
        db.close()

@pytest.fixture
def test_user():
    """Sample user data for testing"""
    return {
        "id": 1,
        "username": "testuser",
        "role": "employee",
        "email": "test@example.com"
    }

@pytest.fixture
def test_admin():
    """Sample admin data for testing"""
    return {
        "id": 2,
        "username": "testadmin",
        "role": "admin",
        "email": "admin@example.com"
    }

@pytest.fixture
def auth_headers(test_user):
    """Generate JWT token for test user"""
    # For testing, we'll create a simple token
    # In a real scenario, you'd use the actual JWT creation logic
    from backend.auth import create_access_token
    token = create_access_token(data={"sub": test_user["username"], "role": test_user["role"]})
    return {"Authorization": f"Bearer {token}"}

@pytest.fixture
def admin_auth_headers(test_admin):
    """Generate JWT token for test admin"""
    from backend.auth import create_access_token
    token = create_access_token(data={"sub": test_admin["username"], "role": test_admin["role"]})
    return {"Authorization": f"Bearer {token}"}