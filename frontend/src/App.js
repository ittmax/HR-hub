// =========================================================
// File: App.js
// Purpose: Main React application component with routing and authentication
// Target: Windows (local dev) → future Linux/WSL
// Config: All settings pulled from config.json
// Standards: See dev_standards.md
// =========================================================

// ==============================
// Setup Block
// ==============================
import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import './App.css';

// Components
import Login from './pages/LoginPage';
import EmployeeDashboard from './pages/EmployeeDashboard';
import AdminDashboard from './pages/AdminDashboard';
import Header from './components/layout/Header';
import EmployeeReviews from './pages/PerformanceReviews/EmployeeReviews';
import ManagerReviews from './pages/PerformanceReviews/ManagerReviews';
import EmployeeTimeOff from './pages/TimeOff/EmployeeTimeOff';
import ManagerTimeOff from './pages/TimeOff/ManagerTimeOff';
import EmployeePayroll from './pages/Payroll/EmployeePayroll';
import AdminPayroll from './pages/Payroll/AdminPayroll';
import EmployeeCompliance from './pages/Compliance/EmployeeCompliance';
import AdminCompliance from './pages/Compliance/AdminCompliance';
import EmployeeBenefits from './pages/Benefits/EmployeeBenefits';
import AdminBenefits from './pages/Benefits/AdminBenefits';
import EmployeeBenefits from './pages/Benefits/EmployeeBenefits';
import AdminBenefits from './pages/Benefits/AdminBenefits';

// API service
import apiService from './services/apiService';

// ==============================
// Main Logic Block
// ==============================

/**
 * Main React application component
 * Handles authentication state and routing
 */
function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if user is already logged in
    const token = localStorage.getItem('token');
    if (token) {
      // Validate token with backend
      apiService.validateToken()
        .then(userData => {
          setUser(userData);
          setIsAuthenticated(true);
        })
        .catch(() => {
          localStorage.removeItem('token');
        })
        .finally(() => {
          setLoading(false);
        });
    } else {
      setLoading(false);
    }
  }, []);

  const handleLogin = (userData, token) => {
    setUser(userData);
    setIsAuthenticated(true);
    localStorage.setItem('token', token);
  };

  const handleLogout = () => {
    setUser(null);
    setIsAuthenticated(false);
    localStorage.removeItem('token');
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner">Loading...</div>
      </div>
    );
  }

  return (
    <Router>
      <div className="App">
        {isAuthenticated && <Header user={user} onLogout={handleLogout} />}

        <main className="main-content">
          <Routes>
            <Route
              path="/login"
              element={
                !isAuthenticated ? (
                  <Login onLogin={handleLogin} />
                ) : (
                  <Navigate to="/dashboard" replace />
                )
              }
            />

            <Route
              path="/dashboard"
              element={
                isAuthenticated ? (
                  user?.role === 'admin' ? (
                    <AdminDashboard user={user} />
                  ) : (
                    <EmployeeDashboard user={user} />
                  )
                ) : (
                  <Navigate to="/login" replace />
                )
              }
            />

            <Route
              path="/reviews"
              element={
                isAuthenticated ? (
                  <EmployeeReviews user={user} />
                ) : (
                  <Navigate to="/login" replace />
                )
              }
            />

            <Route
              path="/manager/reviews"
              element={
                isAuthenticated ? (
                  (user?.role === 'manager' || user?.role === 'admin') ? (
                    <ManagerReviews user={user} />
                  ) : (
                    <Navigate to="/dashboard" replace />
                  )
                ) : (
                  <Navigate to="/login" replace />
                )
              }
            />

            <Route
              path="/timeoff"
              element={
                isAuthenticated ? (
                  <EmployeeTimeOff user={user} />
                ) : (
                  <Navigate to="/login" replace />
                )
              }
            />

            <Route
              path="/manager/timeoff"
              element={
                isAuthenticated ? (
                  (user?.role === 'manager' || user?.role === 'admin') ? (
                    <ManagerTimeOff user={user} />
                  ) : (
                    <Navigate to="/dashboard" replace />
                  )
                ) : (
                  <Navigate to="/login" replace />
                )
              }
            />

            <Route
              path="/payroll"
              element={
                isAuthenticated ? (
                  <EmployeePayroll user={user} />
                ) : (
                  <Navigate to="/login" replace />
                )
              }
            />

            <Route
              path="/admin/payroll"
              element={
                isAuthenticated ? (
                  (user?.role === 'admin' || user?.role === 'hr') ? (
                    <AdminPayroll user={user} />
                  ) : (
                    <Navigate to="/dashboard" replace />
                  )
                ) : (
                  <Navigate to="/login" replace />
                )
              }
            />

            <Route
              path="/compliance"
              element={
                isAuthenticated ? (
                  <EmployeeCompliance user={user} />
                ) : (
                  <Navigate to="/login" replace />
                )
              }
            />

            <Route
              path="/admin/compliance"
              element={
                isAuthenticated ? (
                  (user?.role === 'admin' || user?.role === 'hr') ? (
                    <AdminCompliance user={user} />
                  ) : (
                    <Navigate to="/dashboard" replace />
                  )
                ) : (
                  <Navigate to="/login" replace />
                )
              }
            />

            <Route
              path="/benefits"
              element={
                isAuthenticated ? (
                  <EmployeeBenefits user={user} />
                ) : (
                  <Navigate to="/login" replace />
                )
              }
            />

            <Route
              path="/admin/benefits"
              element={
                isAuthenticated ? (
                  (user?.role === 'admin' || user?.role === 'hr') ? (
                    <AdminBenefits user={user} />
                  ) : (
                    <Navigate to="/dashboard" replace />
                  )
                ) : (
                  <Navigate to="/login" replace />
                )
              }
            />

            <Route
              path="/benefits"
              element={
                isAuthenticated ? (
                  <EmployeeBenefits user={user} />
                ) : (
                  <Navigate to="/login" replace />
                )
              }
            />

            <Route
              path="/admin/benefits"
              element={
                isAuthenticated ? (
                  (user?.role === 'admin' || user?.role === 'hr') ? (
                    <AdminBenefits user={user} />
                  ) : (
                    <Navigate to="/dashboard" replace />
                  )
                ) : (
                  <Navigate to="/login" replace />
                )
              }
            />

            <Route
              path="/"
              element={
                <Navigate to={isAuthenticated ? "/dashboard" : "/login"} replace />
              }
            />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

// ==============================
// Finalization Block
// ==============================

export default App;