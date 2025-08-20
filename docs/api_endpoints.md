# HR Prototype API Documentation

This document provides comprehensive documentation for all API endpoints in the HR Prototype system. The API is built with FastAPI and follows RESTful conventions.

## Base URL
```
http://localhost:8000
```
*Note: Port can be configured via config.json*

## Authentication
Most endpoints require JWT authentication. Include the token in the Authorization header:
```
Authorization: Bearer <your-jwt-token>
```

### Login
```http
POST /login
```

**Request Body:**
```json
{
  "username": "admin",
  "password": "password"
}
```

**Response (200):**
```json
{
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "token_type": "bearer"
}
```

**Response (401):**
```json
{
  "detail": "Invalid credentials"
}
```

## Core Endpoints

### Health Check
```http
GET /health
```

**Authentication:** None required

**Response (200):**
```json
{
  "status": "healthy",
  "config_loaded": true
}
```

### Configuration
```http
GET /config
```

**Authentication:** None required

**Response (200):**
```json
{
  "api_base_url": "http://localhost:8000",
  "auth_mode": "jwt"
}
```

---

## Employees Management

### List All Employees
```http
GET /employees
```

**Authentication:** Required (JWT token)

**Response (200):**
```json
{
  "employees": [
    {
      "id": 1,
      "name": "John Doe",
      "email": "john.doe@company.com",
      "phone": "+1-555-0123",
      "position_id": 1,
      "hire_date": "2024-01-15T00:00:00Z",
      "is_active": true,
      "created_at": "2024-01-15T10:30:00Z",
      "updated_at": "2024-01-15T10:30:00Z"
    }
  ]
}
```

### Create Employee
```http
POST /employees
```

**Authentication:** Required (JWT token)

**Request Body:**
```json
{
  "name": "Jane Smith",
  "email": "jane.smith@company.com",
  "phone": "+1-555-0124",
  "position_id": 2,
  "hire_date": "2024-02-01T00:00:00Z",
  "is_active": true
}
```

**Response (200):**
```json
{
  "message": "Employee created",
  "employee": {
    "id": 2,
    "name": "Jane Smith",
    "email": "jane.smith@company.com",
    "phone": "+1-555-0124",
    "position_id": 2,
    "hire_date": "2024-02-01T00:00:00Z",
    "is_active": true,
    "created_at": "2024-02-01T09:00:00Z",
    "updated_at": "2024-02-01T09:00:00Z"
  }
}
```

### Get Employee by ID
```http
GET /employees/{employee_id}
```

**Authentication:** Required (JWT token)

**Parameters:**
- `employee_id` (path): Employee ID (integer)

**Response (200):**
```json
{
  "employee": {
    "id": 1,
    "name": "John Doe",
    "email": "john.doe@company.com",
    "phone": "+1-555-0123",
    "position_id": 1,
    "hire_date": "2024-01-15T00:00:00Z",
    "is_active": true,
    "created_at": "2024-01-15T10:30:00Z",
    "updated_at": "2024-01-15T10:30:00Z"
  }
}
```

### Update Employee
```http
PUT /employees/{employee_id}
```

**Authentication:** Required (JWT token)

**Parameters:**
- `employee_id` (path): Employee ID (integer)

**Request Body:**
```json
{
  "name": "John Updated",
  "phone": "+1-555-0125"
}
```

**Response (200):**
```json
{
  "message": "Employee updated",
  "employee": {
    "id": 1,
    "name": "John Updated",
    "email": "john.doe@company.com",
    "phone": "+1-555-0125",
    "position_id": 1,
    "hire_date": "2024-01-15T00:00:00Z",
    "is_active": true,
    "created_at": "2024-01-15T10:30:00Z",
    "updated_at": "2024-02-01T14:30:00Z"
  }
}
```

### Delete Employee
```http
DELETE /employees/{employee_id}
```

**Authentication:** Required (JWT token)

**Parameters:**
- `employee_id` (path): Employee ID (integer)

**Response (200):**
```json
{
  "message": "Employee deleted"
}
```

---

## Positions Management

### List All Positions
```http
GET /positions
```

**Authentication:** Required (JWT token)

**Response (200):**
```json
{
  "positions": [
    {
      "id": 1,
      "title": "Software Developer",
      "department": "Engineering",
      "description": "Full-stack software development role",
      "salary_range": "$80,000 - $120,000",
      "created_at": "2024-01-01T00:00:00Z",
      "updated_at": "2024-01-01T00:00:00Z"
    }
  ]
}
```

### Create Position
```http
POST /positions
```

**Authentication:** Required (JWT token)

**Request Body:**
```json
{
  "title": "Senior Developer",
  "department": "Engineering",
  "description": "Senior software development position",
  "salary_range": "$100,000 - $150,000"
}
```

**Response (200):**
```json
{
  "message": "Position created",
  "position": {
    "id": 2,
    "title": "Senior Developer",
    "department": "Engineering",
    "description": "Senior software development position",
    "salary_range": "$100,000 - $150,000",
    "created_at": "2024-02-01T10:00:00Z",
    "updated_at": "2024-02-01T10:00:00Z"
  }
}
```

### Get Position by ID
```http
GET /positions/{position_id}
```

**Authentication:** Required (JWT token)

**Parameters:**
- `position_id` (path): Position ID (integer)

**Response (200):**
```json
{
  "position": {
    "id": 1,
    "title": "Software Developer",
    "department": "Engineering",
    "description": "Full-stack software development role",
    "salary_range": "$80,000 - $120,000",
    "created_at": "2024-01-01T00:00:00Z",
    "updated_at": "2024-01-01T00:00:00Z"
  }
}
```

### Update Position
```http
PUT /positions/{position_id}
```

**Authentication:** Required (JWT token)

**Parameters:**
- `position_id` (path): Position ID (integer)

**Request Body:**
```json
{
  "title": "Senior Software Developer",
  "salary_range": "$90,000 - $130,000"
}
```

**Response (200):**
```json
{
  "message": "Position updated",
  "position": {
    "id": 1,
    "title": "Senior Software Developer",
    "department": "Engineering",
    "description": "Full-stack software development role",
    "salary_range": "$90,000 - $130,000",
    "created_at": "2024-01-01T00:00:00Z",
    "updated_at": "2024-02-01T15:00:00Z"
  }
}
```

### Delete Position
```http
DELETE /positions/{position_id}
```

**Authentication:** Required (JWT token)

**Parameters:**
- `position_id` (path): Position ID (integer)

**Response (200):**
```json
{
  "message": "Position deleted"
}
```

---

## Absence Management

### List All Absences
```http
GET /absences
```

**Authentication:** Required (JWT token)

**Response (200):**
```json
{
  "absences": [
    {
      "id": 1,
      "employee_id": 1,
      "start_date": "2024-03-15T00:00:00Z",
      "end_date": "2024-03-20T00:00:00Z",
      "reason": "vacation",
      "status": "approved",
      "approved_by": 2,
      "created_at": "2024-03-01T09:00:00Z",
      "updated_at": "2024-03-05T14:30:00Z"
    }
  ]
}
```

### Create Absence Request
```http
POST /absences
```

**Authentication:** Required (JWT token)

**Request Body:**
```json
{
  "employee_id": 1,
  "start_date": "2024-04-01T00:00:00Z",
  "end_date": "2024-04-05T00:00:00Z",
  "reason": "vacation"
}
```

**Response (200):**
```json
{
  "message": "Absence created",
  "absence": {
    "id": 2,
    "employee_id": 1,
    "start_date": "2024-04-01T00:00:00Z",
    "end_date": "2024-04-05T00:00:00Z",
    "reason": "vacation",
    "status": "submitted",
    "created_at": "2024-03-15T10:00:00Z",
    "updated_at": "2024-03-15T10:00:00Z"
  }
}
```

### Get Absence by ID
```http
GET /absences/{absence_id}
```

**Authentication:** Required (JWT token)

**Parameters:**
- `absence_id` (path): Absence ID (integer)

**Response (200):**
```json
{
  "absence": {
    "id": 1,
    "employee_id": 1,
    "start_date": "2024-03-15T00:00:00Z",
    "end_date": "2024-03-20T00:00:00Z",
    "reason": "vacation",
    "status": "approved",
    "approved_by": 2,
    "created_at": "2024-03-01T09:00:00Z",
    "updated_at": "2024-03-05T14:30:00Z"
  }
}
```

### Update Absence
```http
PUT /absences/{absence_id}
```

**Authentication:** Required (JWT token)

**Parameters:**
- `absence_id` (path): Absence ID (integer)

**Request Body:**
```json
{
  "status": "approved",
  "approved_by": 2
}
```

**Response (200):**
```json
{
  "message": "Absence updated",
  "absence": {
    "id": 1,
    "employee_id": 1,
    "start_date": "2024-03-15T00:00:00Z",
    "end_date": "2024-03-20T00:00:00Z",
    "reason": "vacation",
    "status": "approved",
    "approved_by": 2,
    "created_at": "2024-03-01T09:00:00Z",
    "updated_at": "2024-03-05T14:30:00Z"
  }
}
```

### Delete Absence
```http
DELETE /absences/{absence_id}
```

**Authentication:** Required (JWT token)

**Parameters:**
- `absence_id` (path): Absence ID (integer)

**Response (200):**
```json
{
  "message": "Absence deleted"
}
```

---

## Applications Management

### List All Applications
```http
GET /applications
```

**Authentication:** Required (JWT token)

**Response (200):**
```json
{
  "applications": [
    {
      "id": 1,
      "candidate_name": "Alice Johnson",
      "email": "alice.johnson@email.com",
      "phone": "+1-555-0126",
      "resume_url": "https://example.com/resume.pdf",
      "position_id": 1,
      "status": "pending",
      "applied_date": "2024-02-15T00:00:00Z",
      "created_at": "2024-02-15T14:20:00Z",
      "updated_at": "2024-02-15T14:20:00Z"
    }
  ]
}
```

### Create Application
```http
POST /applications
```

**Authentication:** Required (JWT token)

**Request Body:**
```json
{
  "candidate_name": "Bob Wilson",
  "email": "bob.wilson@email.com",
  "phone": "+1-555-0127",
  "resume_url": "https://example.com/bob_resume.pdf",
  "position_id": 2,
  "applied_date": "2024-02-20T00:00:00Z"
}
```

**Response (200):**
```json
{
  "message": "Application created",
  "application": {
    "id": 2,
    "candidate_name": "Bob Wilson",
    "email": "bob.wilson@email.com",
    "phone": "+1-555-0127",
    "resume_url": "https://example.com/bob_resume.pdf",
    "position_id": 2,
    "status": "pending",
    "applied_date": "2024-02-20T00:00:00Z",
    "created_at": "2024-02-20T11:30:00Z",
    "updated_at": "2024-02-20T11:30:00Z"
  }
}
```

### Get Application by ID
```http
GET /applications/{application_id}
```

**Authentication:** Required (JWT token)

**Parameters:**
- `application_id` (path): Application ID (integer)

**Response (200):**
```json
{
  "application": {
    "id": 1,
    "candidate_name": "Alice Johnson",
    "email": "alice.johnson@email.com",
    "phone": "+1-555-0126",
    "resume_url": "https://example.com/resume.pdf",
    "position_id": 1,
    "status": "pending",
    "applied_date": "2024-02-15T00:00:00Z",
    "created_at": "2024-02-15T14:20:00Z",
    "updated_at": "2024-02-15T14:20:00Z"
  }
}
```

### Update Application
```http
PUT /applications/{application_id}
```

**Authentication:** Required (JWT token)

**Parameters:**
- `application_id` (path): Application ID (integer)

**Request Body:**
```json
{
  "status": "approved"
}
```

**Response (200):**
```json
{
  "message": "Application updated",
  "application": {
    "id": 1,
    "candidate_name": "Alice Johnson",
    "email": "alice.johnson@email.com",
    "phone": "+1-555-0126",
    "resume_url": "https://example.com/resume.pdf",
    "position_id": 1,
    "status": "approved",
    "applied_date": "2024-02-15T00:00:00Z",
    "created_at": "2024-02-15T14:20:00Z",
    "updated_at": "2024-02-16T09:15:00Z"
  }
}
```

### Delete Application
```http
DELETE /applications/{application_id}
```

**Authentication:** Required (JWT token)

**Parameters:**
- `application_id` (path): Application ID (integer)

**Response (200):**
```json
{
  "message": "Application deleted"
}
```

---

## Error Responses

### 400 Bad Request
```json
{
  "detail": "Validation error details"
}
```

### 401 Unauthorized
```json
{
  "detail": "Invalid token"
}
```

### 404 Not Found
```json
{
  "detail": "Resource not found"
}
```

### 500 Internal Server Error
```json
{
  "detail": "Internal server error"
}
```

---

## Data Types

### Employee
```json
{
  "id": "integer (primary key)",
  "name": "string (required)",
  "email": "string (required, unique)",
  "phone": "string (optional)",
  "position_id": "integer (foreign key)",
  "hire_date": "datetime (ISO 8601)",
  "is_active": "boolean",
  "created_at": "datetime (auto)",
  "updated_at": "datetime (auto)"
}
```

### Position
```json
{
  "id": "integer (primary key)",
  "title": "string (required)",
  "department": "string (required)",
  "description": "text (optional)",
  "salary_range": "string (optional)",
  "created_at": "datetime (auto)",
  "updated_at": "datetime (auto)"
}
```

### Absence
```json
{
  "id": "integer (primary key)",
  "employee_id": "integer (foreign key)",
  "start_date": "datetime (required)",
  "end_date": "datetime (required)",
  "reason": "string (required)",
  "status": "string (pending, approved, rejected)",
  "approved_by": "integer (foreign key, optional)",
  "created_at": "datetime (auto)",
  "updated_at": "datetime (auto)"
}
```

### Application
```json
{
  "id": "integer (primary key)",
  "candidate_name": "string (required)",
  "email": "string (required)",
  "phone": "string (optional)",
  "resume_url": "string (optional)",
  "position_id": "integer (foreign key)",
  "status": "string (pending, approved, rejected)",
  "applied_date": "datetime (required)",
  "created_at": "datetime (auto)",
  "updated_at": "datetime (auto)"
}
```

---

## Rate Limiting

API endpoints are subject to rate limiting:
- 100 requests per minute for authenticated users
- 10 requests per minute for unauthenticated users
- Burst limit: 20 requests

HTTP 429 (Too Many Requests) will be returned when limits are exceeded.

## WebSocket Support

Real-time updates are available via WebSocket:
```
ws://localhost:8000/ws/notifications
```

*Note: WebSocket implementation planned for future versions*

## Interactive Documentation

For interactive API testing and documentation, visit:
- **Swagger UI**: `http://localhost:8000/docs`
- **ReDoc**: `http://localhost:8000/redoc`

These provide live API documentation with the ability to test endpoints directly from the browser.