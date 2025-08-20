# Database Schema Documentation

## Overview
This document describes the database schema for the HR Prototype application. The schema is designed to manage employees, positions, job applications, absences, and performance evaluations.

## Tables

### 1. Employees Table
**Purpose:** Stores information about all employees in the organization.

**Key Fields:**
- `id` (Integer, Primary Key): Unique identifier for each employee
- `name` (String): Full name of the employee
- `email` (String, Unique): Employee's email address
- `phone` (String): Contact phone number
- `position_id` (Integer, Foreign Key): References positions table
- `hire_date` (DateTime): Date when employee was hired
- `is_active` (Boolean): Whether employee is currently active
- `created_at` (DateTime): Record creation timestamp
- `updated_at` (DateTime): Last update timestamp

**Relationships:**
- Belongs to Position (many-to-one)
- Has many Absences (one-to-many)
- Has many Evaluations (one-to-many)

### 2. Positions Table
**Purpose:** Defines job positions and roles within the organization.

**Key Fields:**
- `id` (Integer, Primary Key): Unique identifier for each position
- `title` (String): Job title (e.g., "Software Developer")
- `department` (String): Department name (e.g., "Engineering")
- `description` (Text): Detailed job description
- `salary_range` (String): Salary range for the position
- `created_at` (DateTime): Record creation timestamp
- `updated_at` (DateTime): Last update timestamp

**Relationships:**
- Has many Employees (one-to-many)
- Has many Applications (one-to-many)

### 3. Applications Table
**Purpose:** Manages job applications from candidates.

**Key Fields:**
- `id` (Integer, Primary Key): Unique identifier for each application
- `candidate_name` (String): Full name of the applicant
- `email` (String): Applicant's email address
- `phone` (String): Applicant's phone number
- `resume_url` (String): URL to applicant's resume
- `position_id` (Integer, Foreign Key): Position they're applying for
- `status` (String): Application status (pending, approved, rejected)
- `applied_date` (DateTime): Date of application
- `created_at` (DateTime): Record creation timestamp
- `updated_at` (DateTime): Last update timestamp

**Relationships:**
- Belongs to Position (many-to-one)

### 4. Absences Table
**Purpose:** Tracks employee absence requests and approvals.

**Key Fields:**
- `id` (Integer, Primary Key): Unique identifier for each absence
- `employee_id` (Integer, Foreign Key): Employee requesting absence
- `start_date` (DateTime): Start date of absence
- `end_date` (DateTime): End date of absence
- `reason` (Text): Reason for absence
- `status` (String): Request status (pending, approved, rejected)
- `approved_by` (Integer, Foreign Key): Employee who approved/rejected
- `created_at` (DateTime): Record creation timestamp
- `updated_at` (DateTime): Last update timestamp

**Relationships:**
- Belongs to Employee (many-to-one)
- Belongs to Employee (approver, many-to-one)

### 5. Evaluations Table
**Purpose:** Stores employee performance evaluations and reviews.

**Key Fields:**
- `id` (Integer, Primary Key): Unique identifier for each evaluation
- `employee_id` (Integer, Foreign Key): Employee being evaluated
- `evaluator_id` (Integer, Foreign Key): Employee conducting evaluation
- `evaluation_date` (DateTime): Date of evaluation
- `score` (Integer): Performance score (1-10 scale)
- `comments` (Text): Evaluation comments and feedback
- `goals` (Text): Future performance goals
- `created_at` (DateTime): Record creation timestamp
- `updated_at` (DateTime): Last update timestamp

**Relationships:**
- Belongs to Employee (many-to-one)
- Belongs to Employee (evaluator, many-to-one)

## Relationships Summary
- Employee → Position (Many-to-One)
- Position → Employee (One-to-Many)
- Position → Application (One-to-Many)
- Employee → Absence (One-to-Many)
- Employee → Evaluation (One-to-Many)
- Absence → Employee (approver) (Many-to-One)
- Evaluation → Employee (evaluator) (Many-to-One)

## Notes
- All tables include `created_at` and `updated_at` audit fields
- Foreign key relationships maintain referential integrity
- Status fields use controlled vocabulary (e.g., "pending", "approved", "rejected")
- Email fields are unique where appropriate
- Text fields are used for longer content like descriptions and comments