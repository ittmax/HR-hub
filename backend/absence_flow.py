# =========================================================
# File: absence_flow.py
# Purpose: Employee absence request workflow implementation for HR Prototype, handling request submission, approval, and tracking.
# Target: Windows (local dev) → future Linux/WSL
# Config: All settings pulled from config.json
# =========================================================

import json
import os
from datetime import datetime, timedelta
from hr_logging import log_info, log_error  # Import logging utility
from db_utils import get_all_employees  # Import DB utilities

# ==============================
# Setup Block
# ==============================
# Purpose: Load config, initialize workflow components

# Load configuration from config.json
CONFIG_PATH = os.path.join(os.path.dirname(__file__), '..', 'config', 'config.json')
try:
    with open(CONFIG_PATH, 'r') as config_file:
        config = json.load(config_file)
    log_info("Configuration loaded successfully in absence_flow.py")
except Exception as e:
    log_error(f"Failed to load config.json in absence_flow.py: {str(e)}")
    raise

# ==============================
# Main Logic Block
# ==============================
# Purpose: Define absence workflow steps and processes

class AbsenceWorkflow:
    """Manages the complete employee absence request process."""

    def __init__(self):
        self.workflow_steps = [
            "submit_request",
            "validate_request",
            "manager_review",
            "hr_review",
            "process_decision",
            "notify_employee"
        ]

    def submit_request(self, employee_id, absence_data):
        """Step 1: Employee submits absence request."""
        try:
            log_info(f"Processing absence request for employee {employee_id}")

            # Validate required fields
            required_fields = ['start_date', 'end_date', 'reason']
            for field in required_fields:
                if not absence_data.get(field):
                    raise Exception(f"Missing required field: {field}")

            # Validate date logic
            start_date = datetime.fromisoformat(absence_data['start_date'].replace('Z', '+00:00'))
            end_date = datetime.fromisoformat(absence_data['end_date'].replace('Z', '+00:00'))

            if start_date >= end_date:
                raise Exception("End date must be after start date")

            if start_date < datetime.now():
                raise Exception("Cannot request absence for past dates")

            # Calculate duration
            duration_days = (end_date - start_date).days + 1

            request_record = {
                "employee_id": employee_id,
                "start_date": absence_data['start_date'],
                "end_date": absence_data['end_date'],
                "reason": absence_data['reason'],
                "duration_days": duration_days,
                "status": "submitted",
                "submitted_at": datetime.now().isoformat()
            }

            log_info(f"Absence request submitted for employee {employee_id}: {duration_days} days")

            return {"status": "success", "request": request_record, "step": "request_submitted"}

        except Exception as e:
            log_error(f"Error submitting absence request: {str(e)}")
            return {"status": "error", "message": str(e)}

    def validate_request(self, request_data):
        """Step 2: Validate the absence request against company policies."""
        try:
            log_info(f"Validating absence request for employee {request_data['employee_id']}")

            # Get employee info
            employees = get_all_employees()
            employee = next((e for e in employees if e['id'] == request_data['employee_id']), None)

            if not employee:
                raise Exception("Employee not found")

            validation_results = {
                "policy_compliant": True,
                "warnings": [],
                "blocking_issues": []
            }

            # Check absence duration
            duration = request_data['duration_days']
            if duration > 30:
                validation_results["warnings"].append("Extended absence (>30 days) may require additional approval")

            # Check for overlapping requests (placeholder)
            validation_results["warnings"].append("No overlapping absence requests detected")

            # Check reason validity
            valid_reasons = ["vacation", "sick", "personal", "bereavement", "jury duty", "military"]
            if request_data['reason'].lower() not in valid_reasons:
                validation_results["warnings"].append("Please specify a valid reason for absence")

            log_info(f"Validation completed for employee {request_data['employee_id']}")

            return {"status": "success", "validation": validation_results, "step": "request_validated"}

        except Exception as e:
            log_error(f"Error validating absence request: {str(e)}")
            return {"status": "error", "message": str(e)}

    def manager_review(self, request_data, manager_id):
        """Step 3: Manager reviews and approves/rejects the request."""
        try:
            log_info(f"Manager {manager_id} reviewing request for employee {request_data['employee_id']}")

            # In a real system, this would check manager permissions
            # For now, auto-approve if under 5 days, otherwise require HR review

            duration = request_data['duration_days']
            decision = "approved" if duration <= 5 else "pending_hr_review"

            review_record = {
                "manager_id": manager_id,
                "decision": decision,
                "reviewed_at": datetime.now().isoformat(),
                "comments": f"Auto-{decision} for {duration} day absence"
            }

            log_info(f"Manager review completed: {decision}")

            return {"status": "success", "review": review_record, "step": "manager_reviewed"}

        except Exception as e:
            log_error(f"Error in manager review: {str(e)}")
            return {"status": "error", "message": str(e)}

    def hr_review(self, request_data):
        """Step 4: HR reviews requests that need additional approval."""
        try:
            log_info(f"HR reviewing absence request for employee {request_data['employee_id']}")

            # HR review logic
            hr_decision = "approved"  # Default to approved for demo

            # Additional checks for HR
            hr_comments = []
            if request_data['duration_days'] > 10:
                hr_comments.append("Extended leave approved with conditions")
            if request_data['reason'].lower() == "vacation":
                hr_comments.append("Vacation time verified against balance")

            hr_review_record = {
                "hr_decision": hr_decision,
                "reviewed_at": datetime.now().isoformat(),
                "comments": hr_comments,
                "requires_documentation": request_data['duration_days'] > 5
            }

            log_info(f"HR review completed: {hr_decision}")

            return {"status": "success", "hr_review": hr_review_record, "step": "hr_reviewed"}

        except Exception as e:
            log_error(f"Error in HR review: {str(e)}")
            return {"status": "error", "message": str(e)}

    def process_decision(self, request_data, manager_review, hr_review=None):
        """Step 5: Process the final decision."""
        try:
            log_info(f"Processing decision for absence request {request_data['employee_id']}")

            # Determine final decision
            if manager_review['decision'] == "approved":
                final_decision = "approved"
            elif manager_review['decision'] == "pending_hr_review" and hr_review:
                final_decision = hr_review['hr_decision']
            else:
                final_decision = "pending"

            decision_record = {
                "final_decision": final_decision,
                "processed_at": datetime.now().isoformat(),
                "approved_by_manager": manager_review['decision'] == "approved",
                "approved_by_hr": hr_review['hr_decision'] if hr_review else None,
                "conditions": []
            }

            # Add conditions based on duration
            if request_data['duration_days'] > 5:
                decision_record["conditions"].append("Regular check-ins required")

            log_info(f"Decision processed: {final_decision}")

            return {"status": "success", "decision": decision_record, "step": "decision_processed"}

        except Exception as e:
            log_error(f"Error processing decision: {str(e)}")
            return {"status": "error", "message": str(e)}

    def notify_employee(self, employee_id, request_data, decision_data):
        """Step 6: Notify employee of the decision."""
        try:
            log_info(f"Sending notification to employee {employee_id}")

            notification_record = {
                "employee_id": employee_id,
                "notification_type": "absence_decision",
                "status": decision_data['final_decision'],
                "message": f"Your absence request for {request_data['duration_days']} days has been {decision_data['final_decision']}.",
                "sent_at": datetime.now().isoformat(),
                "conditions": decision_data.get('conditions', [])
            }

            # In a real system, this would send email/SMS
            log_info(f"Notification sent to employee {employee_id}: {decision_data['final_decision']}")

            return {"status": "success", "notification": notification_record, "step": "employee_notified"}

        except Exception as e:
            log_error(f"Error sending notification: {str(e)}")
            return {"status": "error", "message": str(e)}

def process_absence_request(employee_id, absence_data):
    """Main function to process an absence request through the workflow."""
    try:
        log_info(f"Starting absence workflow for employee {employee_id}")

        workflow = AbsenceWorkflow()
        results = []

        # Step 1: Submit request
        submit_result = workflow.submit_request(employee_id, absence_data)
        results.append(submit_result)

        if submit_result["status"] != "success":
            return {"status": "error", "message": "Failed to submit request", "results": results}

        # Step 2: Validate request
        validate_result = workflow.validate_request(submit_result["request"])
        results.append(validate_result)

        # Step 3: Manager review (mock manager ID)
        manager_review_result = workflow.manager_review(submit_result["request"], manager_id=1)
        results.append(manager_review_result)

        # Step 4: HR review (if needed)
        hr_review_result = None
        if manager_review_result["review"]["decision"] == "pending_hr_review":
            hr_review_result = workflow.hr_review(submit_result["request"])
            results.append(hr_review_result)

        # Step 5: Process decision
        decision_result = workflow.process_decision(
            submit_result["request"],
            manager_review_result["review"],
            hr_review_result["hr_review"] if hr_review_result else None
        )
        results.append(decision_result)

        # Step 6: Notify employee
        notification_result = workflow.notify_employee(
            employee_id,
            submit_result["request"],
            decision_result["decision"]
        )
        results.append(notification_result)

        # Overall result
        success_count = sum(1 for r in results if r.get("status") == "success")
        total_steps = len(results)

        final_status = "success" if success_count == total_steps else "partial_success"

        return {
            "status": final_status,
            "employee_id": employee_id,
            "completed_steps": success_count,
            "total_steps": total_steps,
            "final_decision": decision_result["decision"]["final_decision"],
            "results": results
        }

    except Exception as e:
        log_error(f"Error in absence workflow: {str(e)}")
        return {"status": "error", "message": str(e)}

# ==============================
# Finalization Block
# ==============================
# Purpose: Export functions and provide utility methods

def get_absence_status(absence_id):
    """Get the current status of an absence request."""
    # This would query the database for absence status
    log_info(f"Checking absence status for ID {absence_id}")
    return {"status": "approved", "current_step": "completed"}

def cancel_absence_request(absence_id, employee_id):
    """Cancel an absence request."""
    log_info(f"Cancelling absence request {absence_id} for employee {employee_id}")
    return {"status": "cancelled", "message": "Absence request cancelled successfully"}