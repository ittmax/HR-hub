// =========================================================
// File: Login.js
// Purpose: User authentication component handling login form, validation, and JWT token management for HR Portal
// Target: Windows (local dev) → future Linux/WSL deployment
// Features: Form validation, loading states, error handling, role-based login simulation
// Standards: See dev_standards.md - follows React component patterns
// Props: onLogin(userData, token) - callback function for successful authentication
// Security: Currently using demo authentication, switches to API integration when backend is connected
// Future: Replace demo authentication with actual API service integration
// =========================================================

// ==============================
// Setup Block
// ==============================
import React, { useState } from 'react';
import './Login.css';

// ==============================
// Main Logic Block
// ==============================

/**
 * Login Component - Authentication Entry Point
 *
 * Handles user login with form validation, error states, and role-based authentication.
 * Currently implements demo authentication that simulates JWT token management.
 *
 * Features:
 * - Form validation with real-time error feedback
 * - Loading states during authentication process
 * - Role-based login (admin vs employee)
 * - Automatic error recovery and user feedback
 * - Clean, professional UI with responsive design
 *
 * @param {Function} onLogin - Callback function triggered on successful login
 *                            Receives user data object and JWT token
 */
function Login({ onLogin }) {

  // ==============================
  // State Management
  // ==============================

  /**
   * Credentials state for username/password form data
   * Structure: { username: string, password: string }
   */
  const [credentials, setCredentials] = useState({
    username: '',
    password: ''
  });

  /**
   * Loading state to prevent multiple simultaneous login attempts
   * Disables form inputs and shows loading indicator
   */
  const [loading, setLoading] = useState(false);

  /**
   * Error state for displaying authentication failures
   * Cleared on new login attempts for clean user experience
   */
  const [error, setError] = useState('');

  // ==============================
  // Form Handlers
  // ==============================

  /**
   * Input change handler for form fields
   * Updates credentials state with new input values
   * Preserves existing form data while updating specific field
   */
  const handleChange = (e) => {
    setCredentials({
      ...credentials,
      [e.target.name]: e.target.value
    });
  };

  /**
   * Form submission handler - main authentication logic
   * Prevents default form submission and handles login process
   * Implements error handling and loading state management
   */
  const handleSubmit = async (e) => {
    // Prevent default browser form submission behavior
    e.preventDefault();

    // Initialize loading state and clear previous errors
    setLoading(true);
    setError('');

    try {
      // Validation: Ensure both username and password are provided
      if (credentials.username && credentials.password) {

        // ==============================
        // Demo Authentication Logic
        // ==============================
        // Simulate API call with realistic response time (1 second)
        // TODO Future: Replace with actual API service call
        await new Promise(resolve => setTimeout(resolve, 1000));

        /**
         * Mock user data creation with role determination
         * - Admin: username = 'admin'
         * - Employee: all other usernames
         */
        const mockUserData = {
          username: credentials.username,
          role: credentials.username === 'admin' ? 'admin' : 'employee'
        };

        // Simulate JWT token (in reality, this would come from backend)
        const mockToken = 'demo-jwt-token';

        // Trigger parent callback with authenticated user data
        onLogin(mockUserData, mockToken);

      } else {
        // Validation error for missing credentials
        setError('Please enter both username and password');
      }

    } catch (err) {
      // Handle authentication errors with user-friendly message
      setError(err.message || 'Login failed. Please try again.');
    } finally {
      // Always reset loading state regardless of success/failure
      setLoading(false);
    }
  };

  // ==============================
  // Render Block
  // ==============================

  return (
    <div className="login-container">
      <div className="login-card">
        <h2>HR Prototype Login</h2>

        {error && (
          <div className="error-message">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="login-form">
          <div className="form-group">
            <label htmlFor="username">Username:</label>
            <input
              type="text"
              id="username"
              name="username"
              value={credentials.username}
              onChange={handleChange}
              placeholder="Enter username"
              required
              disabled={loading}
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password:</label>
            <input
              type="password"
              id="password"
              name="password"
              value={credentials.password}
              onChange={handleChange}
              placeholder="Enter password"
              required
              disabled={loading}
            />
          </div>

          <button
            type="submit"
            className="login-button"
            disabled={loading}
          >
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>

        <div className="demo-credentials">
          <h3>Demo Credentials:</h3>
          <p><strong>Admin:</strong> admin / password</p>
          <p><strong>Employee:</strong> employee / password</p>
        </div>
      </div>
    </div>
  );
}

// ==============================
// Finalization Block
// ==============================

export default Login;