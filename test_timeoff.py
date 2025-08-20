#!/usr/bin/env python3
"""
Time-Off Management Testing Script
===================================
Comprehensive test suite for Directive #2: Time-Off Management
Tests all API endpoints, validation, and business logic.
"""

import requests
import json
import time
from datetime import datetime, timedelta

# Configuration
BASE_URL = "http://localhost:8000"
HEADERS = {"Content-Type": "application/json"}

# Test data
test_employee = {
    "id": 1,
    "name": "Test Employee",
    "email": "test@example.com"
}

test_manager = {
    "id": 2,
    "name": "Test Manager",
    "email": "manager@example.com"
}

class TimeOffTester:
    def __init__(self):
        self.test_results = []
        self.created_request_id = None

    def log_test(self, test_name, success, message=""):
        """Log test results"""
        status = "✅ PASS" if success else "❌ FAIL"
        self.test_results.append(f"{status} {test_name}")
        if message:
            self.test_results.append(f"   {message}")
        print(f"{status} {test_name}")
        if message:
            print(f"   {message}")

    def test_health_check(self):
        """Test API health endpoint"""
        try:
            response = requests.get(f"{BASE_URL}/health")
            if response.status_code == 200:
                self.log_test("Health Check", True, f"Status: {response.json().get('status', 'unknown')}")
                return True
            else:
                self.log_test("Health Check", False, f"HTTP {response.status_code}")
                return False
        except Exception as e:
            self.log_test("Health Check", False, str(e))
            return False

    def test_api_docs(self):
        """Test API documentation endpoint"""
        try:
            response = requests.get(f"{BASE_URL}/docs")
            if response.status_code == 200:
                self.log_test("API Documentation", True, "Swagger UI accessible")
                return True
            else:
                self.log_test("API Documentation", False, f"HTTP {response.status_code}")
                return False
        except Exception as e:
            self.log_test("API Documentation", False, str(e))
            return False

    def test_submit_request(self):
        """Test submitting a time-off request"""
        try:
            request_data = {
                "employee_id": test_employee["id"],
                "start_date": (datetime.now() + timedelta(days=5)).isoformat(),
                "end_date": (datetime.now() + timedelta(days=7)).isoformat(),
                "request_type": "vacation",
                "reason": "Family vacation"
            }

            response = requests.post(f"{BASE_URL}/timeoff", json=request_data, headers=HEADERS)

            if response.status_code == 200:
                data = response.json()
                self.created_request_id = data["id"]
                self.log_test("Submit Time-Off Request", True,
                            f"Created request ID: {self.created_request_id}")
                return True
            else:
                self.log_test("Submit Time-Off Request", False,
                            f"HTTP {response.status_code}: {response.text}")
                return False
        except Exception as e:
            self.log_test("Submit Time-Off Request", False, str(e))
            return False

    def test_submit_invalid_request(self):
        """Test submitting invalid request (end date before start date)"""
        try:
            request_data = {
                "employee_id": test_employee["id"],
                "start_date": (datetime.now() + timedelta(days=7)).isoformat(),
                "end_date": (datetime.now() + timedelta(days=5)).isoformat(),  # Invalid: end before start
                "request_type": "vacation",
                "reason": "Test invalid dates"
            }

            response = requests.post(f"{BASE_URL}/timeoff", json=request_data, headers=HEADERS)

            if response.status_code == 400:
                self.log_test("Invalid Date Validation", True, "Correctly rejected invalid dates")
                return True
            else:
                self.log_test("Invalid Date Validation", False,
                            f"Expected 400, got {response.status_code}: {response.text}")
                return False
        except Exception as e:
            self.log_test("Invalid Date Validation", False, str(e))
            return False

    def test_list_all_requests(self):
        """Test listing all time-off requests"""
        try:
            response = requests.get(f"{BASE_URL}/timeoff")
            if response.status_code == 200:
                data = response.json()
                self.log_test("List All Requests", True, f"Found {len(data)} requests")
                return True
            else:
                self.log_test("List All Requests", False, f"HTTP {response.status_code}")
                return False
        except Exception as e:
            self.log_test("List All Requests", False, str(e))
            return False

    def test_filter_by_employee(self):
        """Test filtering requests by employee ID"""
        try:
            response = requests.get(f"{BASE_URL}/timeoff?employee_id={test_employee['id']}")
            if response.status_code == 200:
                data = response.json()
                # Check if all returned requests belong to the specified employee
                all_match = all(req["employee_id"] == test_employee["id"] for req in data)
                self.log_test("Filter by Employee", all_match,
                            f"Found {len(data)} requests for employee {test_employee['id']}")
                return all_match
            else:
                self.log_test("Filter by Employee", False, f"HTTP {response.status_code}")
                return False
        except Exception as e:
            self.log_test("Filter by Employee", False, str(e))
            return False

    def test_filter_by_status(self):
        """Test filtering requests by status"""
        try:
            response = requests.get(f"{BASE_URL}/timeoff?status=pending")
            if response.status_code == 200:
                data = response.json()
                # Check if all returned requests have pending status
                all_match = all(req["status"] == "pending" for req in data)
                self.log_test("Filter by Status", all_match,
                            f"Found {len(data)} pending requests")
                return all_match
            else:
                self.log_test("Filter by Status", False, f"HTTP {response.status_code}")
                return False
        except Exception as e:
            self.log_test("Filter by Status", False, str(e))
            return False

    def test_get_specific_request(self):
        """Test getting a specific request by ID"""
        if not self.created_request_id:
            self.log_test("Get Specific Request", False, "No request ID available")
            return False

        try:
            response = requests.get(f"{BASE_URL}/timeoff/{self.created_request_id}")
            if response.status_code == 200:
                data = response.json()
                if data["id"] == self.created_request_id:
                    self.log_test("Get Specific Request", True,
                                f"Retrieved request {self.created_request_id}")
                    return True
                else:
                    self.log_test("Get Specific Request", False, "Wrong request returned")
                    return False
            else:
                self.log_test("Get Specific Request", False, f"HTTP {response.status_code}")
                return False
        except Exception as e:
            self.log_test("Get Specific Request", False, str(e))
            return False

    def test_approve_request(self):
        """Test approving a time-off request"""
        if not self.created_request_id:
            self.log_test("Approve Request", False, "No request ID available")
            return False

        try:
            update_data = {
                "status": "approved",
                "approver_id": test_manager["id"]
            }
            response = requests.put(f"{BASE_URL}/timeoff/{self.created_request_id}",
                                  json=update_data, headers=HEADERS)

            if response.status_code == 200:
                data = response.json()
                if data["status"] == "approved":
                    self.log_test("Approve Request", True,
                                f"Request {self.created_request_id} approved")
                    return True
                else:
                    self.log_test("Approve Request", False, "Status not updated to approved")
                    return False
            else:
                self.log_test("Approve Request", False, f"HTTP {response.status_code}")
                return False
        except Exception as e:
            self.log_test("Approve Request", False, str(e))
            return False

    def test_deny_request(self):
        """Test denying a time-off request"""
        try:
            # Create a new request to deny
            request_data = {
                "employee_id": test_employee["id"],
                "start_date": (datetime.now() + timedelta(days=10)).isoformat(),
                "end_date": (datetime.now() + timedelta(days=12)).isoformat(),
                "request_type": "sick",
                "reason": "Test sick leave"
            }

            response = requests.post(f"{BASE_URL}/timeoff", json=request_data, headers=HEADERS)
            if response.status_code != 200:
                self.log_test("Deny Request", False, "Could not create test request")
                return False

            new_request_id = response.json()["id"]

            # Now deny it
            update_data = {
                "status": "denied",
                "approver_id": test_manager["id"]
            }
            response = requests.put(f"{BASE_URL}/timeoff/{new_request_id}",
                                  json=update_data, headers=HEADERS)

            if response.status_code == 200:
                data = response.json()
                if data["status"] == "denied":
                    self.log_test("Deny Request", True, f"Request {new_request_id} denied")
                    return True
                else:
                    self.log_test("Deny Request", False, "Status not updated to denied")
                    return False
            else:
                self.log_test("Deny Request", False, f"HTTP {response.status_code}")
                return False
        except Exception as e:
            self.log_test("Deny Request", False, str(e))
            return False

    def test_cancel_request(self):
        """Test canceling a time-off request"""
        try:
            # Create a new request to cancel
            request_data = {
                "employee_id": test_employee["id"],
                "start_date": (datetime.now() + timedelta(days=15)).isoformat(),
                "end_date": (datetime.now() + timedelta(days=16)).isoformat(),
                "request_type": "personal",
                "reason": "Test personal leave"
            }

            response = requests.post(f"{BASE_URL}/timeoff", json=request_data, headers=HEADERS)
            if response.status_code != 200:
                self.log_test("Cancel Request", False, "Could not create test request")
                return False

            new_request_id = response.json()["id"]

            # Now cancel it
            response = requests.delete(f"{BASE_URL}/timeoff/{new_request_id}")

            if response.status_code == 200:
                self.log_test("Cancel Request", True, f"Request {new_request_id} canceled")
                return True
            else:
                self.log_test("Cancel Request", False, f"HTTP {response.status_code}")
                return False
        except Exception as e:
            self.log_test("Cancel Request", False, str(e))
            return False

    def run_all_tests(self):
        """Run all tests"""
        print("🚀 Starting Time-Off Management Test Suite")
        print("=" * 50)

        # Basic connectivity tests
        self.test_health_check()
        self.test_api_docs()

        # Core functionality tests
        self.test_submit_request()
        self.test_submit_invalid_request()
        self.test_list_all_requests()
        self.test_filter_by_employee()
        self.test_filter_by_status()
        self.test_get_specific_request()

        # Manager action tests
        self.test_approve_request()
        self.test_deny_request()

        # Employee action tests
        self.test_cancel_request()

        # Summary
        print("\n" + "=" * 50)
        print("📊 TEST SUMMARY")
        print("=" * 50)

        passed = sum(1 for result in self.test_results if "✅ PASS" in result)
        failed = sum(1 for result in self.test_results if "❌ FAIL" in result)

        for result in self.test_results:
            print(result)

        print(f"\nTotal Tests: {passed + failed}")
        print(f"✅ Passed: {passed}")
        print(f"❌ Failed: {failed}")

        if failed == 0:
            print("\n🎉 All tests passed! Time-Off Management is working correctly.")
        else:
            print(f"\n⚠️  {failed} tests failed. Please review the issues above.")

        return failed == 0

if __name__ == "__main__":
    tester = TimeOffTester()
    success = tester.run_all_tests()
    exit(0 if success else 1)