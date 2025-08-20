# =========================================================
# File: onboarding.py
# Purpose: Employee onboarding workflow implementation for HR Prototype, handling new employee setup and documentation generation.
# Target: Windows (local dev) → future Linux/WSL
# Config: All settings pulled from config.json
# =========================================================

import json
import os
from datetime import datetime
from hr_logging import log_info, log_error  # Import logging utility
from db_utils import create_employee, get_all_positions  # Import DB utilities

# ==============================
# Setup Block
# ==============================
# Purpose: Load config, initialize workflow components

# Load configuration from config.json
CONFIG_PATH = os.path.join(os.path.dirname(__file__), '..', 'config', 'config.json')
try:
    with open(CONFIG_PATH, 'r') as config_file:
        config = json.load(config_file)
    log_info("Configuration loaded successfully in onboarding.py")
except Exception as e:
    log_error(f"Failed to load config.json in onboarding.py: {str(e)}")
    raise

# ==============================
# Main Logic Block
# ==============================
# Purpose: Define onboarding workflow steps and processes

class OnboardingWorkflow:
    """Manages the complete employee onboarding process."""

    def __init__(self):
        self.workflow_steps = [
            "create_employee_profile",
            "assign_position",
            "generate_contract",
            "setup_credentials",
            "schedule_orientation",
            "complete_onboarding"
        ]

    def create_employee_profile(self, employee_data):
        """Step 1: Create basic employee profile."""
        try:
            log_info(f"Creating employee profile for: {employee_data.get('name')}")

            # Create employee record
            result = create_employee(employee_data)

            if result:
                log_info(f"Employee profile created successfully with ID: {result.get('id')}")
                return {"status": "success", "employee_id": result.get("id"), "step": "profile_created"}
            else:
                raise Exception("Failed to create employee profile")

        except Exception as e:
            log_error(f"Error creating employee profile: {str(e)}")
            return {"status": "error", "message": str(e)}

    def assign_position(self, employee_id, position_id):
        """Step 2: Assign position to employee."""
        try:
            log_info(f"Assigning position {position_id} to employee {employee_id}")

            # Get position details
            positions = get_all_positions()
            position = next((p for p in positions if p['id'] == position_id), None)

            if not position:
                raise Exception(f"Position {position_id} not found")

            # Update employee with position assignment
            log_info(f"Position '{position['title']}' assigned to employee {employee_id}")

            return {"status": "success", "position": position, "step": "position_assigned"}

        except Exception as e:
            log_error(f"Error assigning position: {str(e)}")
            return {"status": "error", "message": str(e)}

    def generate_contract(self, employee_id, position_data):
        """Step 3: Generate placeholder contract PDF."""
        try:
            log_info(f"Generating contract for employee {employee_id}")

            # Create placeholder contract content
            contract_content = f"""
            EMPLOYMENT CONTRACT

            Employee Name: {position_data.get('employee_name', 'New Employee')}
            Position: {position_data.get('position_title', 'Not Assigned')}
            Start Date: {datetime.now().strftime('%Y-%m-%d')}

            This is a placeholder contract generated as part of the onboarding process.
            In a production system, this would be replaced with an actual contract
            generation system that creates professional PDF documents.

            Terms and conditions would be detailed here...
            """

            # In a real implementation, this would generate an actual PDF
            log_info(f"Contract generated for employee {employee_id}")

            return {"status": "success", "contract_content": contract_content, "step": "contract_generated"}

        except Exception as e:
            log_error(f"Error generating contract: {str(e)}")
            return {"status": "error", "message": str(e)}

    def setup_credentials(self, employee_id, employee_data):
        """Step 4: Set up system credentials."""
        try:
            log_info(f"Setting up credentials for employee {employee_id}")

            # Generate default credentials
            username = employee_data.get('email', f"employee{employee_id}").split('@')[0]
            default_password = "Welcome123!"  # In production, this would be more secure

            credentials = {
                "username": username,
                "default_password": default_password,
                "requires_password_change": True,
                "account_status": "pending_activation"
            }

            log_info(f"Credentials set up for employee {employee_id}")

            return {"status": "success", "credentials": credentials, "step": "credentials_setup"}

        except Exception as e:
            log_error(f"Error setting up credentials: {str(e)}")
            return {"status": "error", "message": str(e)}

    def schedule_orientation(self, employee_id):
        """Step 5: Schedule orientation session."""
        try:
            log_info(f"Scheduling orientation for employee {employee_id}")

            # Schedule default orientation
            orientation_schedule = {
                "date": (datetime.now().replace(day=15)).strftime('%Y-%m-%d'),
                "time": "09:00 AM",
                "location": "Main Conference Room",
                "duration": "2 hours",
                "topics": [
                    "Company Overview",
                    "HR Policies",
                    "Benefits Enrollment",
                    "IT Setup",
                    "Team Introductions"
                ]
            }

            log_info(f"Orientation scheduled for employee {employee_id}")

            return {"status": "success", "orientation": orientation_schedule, "step": "orientation_scheduled"}

        except Exception as e:
            log_error(f"Error scheduling orientation: {str(e)}")
            return {"status": "error", "message": str(e)}

    def complete_onboarding(self, employee_id):
        """Step 6: Mark onboarding as complete."""
        try:
            log_info(f"Completing onboarding for employee {employee_id}")

            completion_data = {
                "completed_at": datetime.now().isoformat(),
                "status": "onboarding_complete",
                "next_steps": [
                    "Complete required training modules",
                    "Set up direct deposit",
                    "Enroll in benefits program",
                    "Schedule performance review (90 days)"
                ]
            }

            log_info(f"Onboarding completed for employee {employee_id}")

            return {"status": "success", "completion_data": completion_data, "step": "onboarding_complete"}

        except Exception as e:
            log_error(f"Error completing onboarding: {str(e)}")
            return {"status": "error", "message": str(e)}

def start_onboarding(employee_data, position_id):
    """Main function to initiate the onboarding workflow."""
    try:
        log_info("Starting onboarding workflow")

        workflow = OnboardingWorkflow()
        results = []

        # Step 1: Create employee profile
        profile_result = workflow.create_employee_profile(employee_data)
        results.append(profile_result)

        if profile_result["status"] != "success":
            return {"status": "error", "message": "Failed to create employee profile", "results": results}

        employee_id = profile_result["employee_id"]

        # Step 2: Assign position
        position_result = workflow.assign_position(employee_id, position_id)
        results.append(position_result)

        # Step 3: Generate contract
        contract_result = workflow.generate_contract(employee_id, {
            "employee_name": employee_data.get("name"),
            "position_title": position_result.get("position", {}).get("title", "Unknown")
        })
        results.append(contract_result)

        # Step 4: Setup credentials
        credentials_result = workflow.setup_credentials(employee_id, employee_data)
        results.append(credentials_result)

        # Step 5: Schedule orientation
        orientation_result = workflow.schedule_orientation(employee_id)
        results.append(orientation_result)

        # Step 6: Complete onboarding
        completion_result = workflow.complete_onboarding(employee_id)
        results.append(completion_result)

        # Overall result
        success_count = sum(1 for r in results if r.get("status") == "success")
        total_steps = len(results)

        final_status = "success" if success_count == total_steps else "partial_success"

        return {
            "status": final_status,
            "employee_id": employee_id,
            "completed_steps": success_count,
            "total_steps": total_steps,
            "results": results
        }

    except Exception as e:
        log_error(f"Error in onboarding workflow: {str(e)}")
        return {"status": "error", "message": str(e)}

# ==============================
# Finalization Block
# ==============================
# Purpose: Cleanup and export functions

def get_onboarding_status(employee_id):
    """Get the current onboarding status for an employee."""
    # This would query the database for onboarding status
    log_info(f"Checking onboarding status for employee {employee_id}")
    return {"status": "in_progress", "completed_steps": 3, "total_steps": 6}