# HR Portal Project

A full-stack HR management system with React frontend and FastAPI backend.

## 🚀 Quick Start

### Development Mode
For development, run frontend and backend separately:

```bash
# Terminal 1: Start React dev server
cd frontend
npm run dev

# Terminal 2: Start FastAPI backend
cd backend
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

### Production Mode
For production, FastAPI serves both API and static React files:

```bash
# Build React frontend
cd frontend
npm run build

# Start FastAPI server (serves everything)
cd backend
uvicorn main:app --host 0.0.0.0 --port 8000
```

## 🌐 Access Points

- **Main Application:** http://localhost:8000 (serves React app)
- **API Endpoints:** http://localhost:8000/api/* (FastAPI endpoints)
- **API Documentation:** http://localhost:8000/docs
- **Alternative Docs:** http://localhost:8000/redoc
- **Health Check:** http://localhost:8000/health

## 📋 API Structure

All API endpoints are now prefixed with `/api/`:

- `/api/employees` - Employee management
- `/api/positions` - Job positions
- `/api/applications` - Job applications
- `/api/absences` - Time off requests
- `/api/reviews` - Performance reviews
- `/api/timeoff` - Time off management
- `/api/payroll` - Payroll operations
- `/api/compliance` - Compliance management
- `/api/benefits` - Employee benefits
- `/api/analytics` - Analytics and reporting

## 🔧 Features

- **Frontend:** React application with routing
- **Backend:** FastAPI with JWT authentication
- **Database:** SQLAlchemy ORM
- **Authentication:** JWT-based login system
- **Static Serving:** Production-ready static file serving

## 🎯 Default Credentials

- **Username:** admin
- **Password:** password
