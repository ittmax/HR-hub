/*
=============================================================
File: index.jsx
Purpose: Main React component for HR Prototype frontend, handling UI rendering, state management, and API integration.
Target: Windows (local dev) → future Linux/WSL
Config: All settings pulled from config.json (e.g., server_port for API URL)
=============================================================
*/

import React, { useState, useEffect } from 'react';
import ReactDOM from 'react-dom/client';

// ==============================
// Setup Block
// ==============================
// Purpose: Load config, set up global variables, initialize app

// Global config variable
let API_BASE_URL = 'http://localhost:8000'; // Default fallback

// Function to load configuration from backend
const loadConfig = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/config`);
    if (response.ok) {
      const config = await response.json();
      API_BASE_URL = config.api_base_url;
      console.log('Configuration loaded from backend:', config);
    } else {
      console.warn('Failed to load config from backend, using default');
    }
  } catch (error) {
    console.warn('Error loading config from backend, using default:', error);
  }
};

// ==============================
// Main Logic Block
// ==============================
// Purpose: Define main React component with state and API calls

function App() {
  // State management
  const [currentView, setCurrentView] = useState('login');
  const [employees, setEmployees] = useState([]);
  const [positions, setPositions] = useState([]);
  const [absences, setAbsences] = useState([]);
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userRole, setUserRole] = useState(null);
  const [token, setToken] = useState(null);

  // Authentication functions
  const login = async (username, password) => {
    try {
      const response = await fetch(`${API_BASE_URL}/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ username, password }),
      });

      if (response.ok) {
        const data = await response.json();
        setToken(data.access_token);
        setIsAuthenticated(true);
        setUserRole('admin'); // Mock role
        setCurrentView('dashboard');
        console.log('Login successful');
      } else {
        throw new Error('Login failed');
      }
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  const logout = () => {
    setToken(null);
    setIsAuthenticated(false);
    setUserRole(null);
    setCurrentView('login');
    console.log('Logged out');
  };

  // API call function with authentication
  const fetchData = async (endpoint, options = {}) => {
    setLoading(true);
    setError(null);
    try {
      const headers = {
        'Content-Type': 'application/json',
        ...options.headers,
      };

      if (token) {
        headers['Authorization'] = `Bearer ${token}`;
      }

      const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        ...options,
        headers,
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data = await response.json();
      return data;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // Load employees data
  const loadEmployees = async () => {
    try {
      const data = await fetchData('/employees');
      setEmployees(data.employees || []);
    } catch (err) {
      console.error('Failed to load employees:', err);
    }
  };

  // Navigation component
  const Navigation = () => {
    if (!isAuthenticated) return null;

    return (
      <nav style={{ padding: '1rem', backgroundColor: '#f0f0f0', marginBottom: '2rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <button onClick={() => setCurrentView('dashboard')} style={{ margin: '0 1rem' }}>
              Dashboard
            </button>
            <button onClick={() => setCurrentView('employees')} style={{ margin: '0 1rem' }}>
              Employees
            </button>
            {userRole === 'admin' && (
              <>
                <button onClick={() => setCurrentView('admin')} style={{ margin: '0 1rem' }}>
                  Admin
                </button>
                <button onClick={() => setCurrentView('analytics')} style={{ margin: '0 1rem' }}>
                  Analytics
                </button>
              </>
            )}
            <button onClick={() => setCurrentView('help')} style={{ margin: '0 1rem' }}>
              Help
            </button>
          </div>
          <button onClick={logout} style={{ margin: '0 1rem', backgroundColor: '#dc3545', color: 'white' }}>
            Logout
          </button>
        </div>
      </nav>
    );
  };

  // Login view
  const Login = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');

    const handleLogin = async (e) => {
      e.preventDefault();
      try {
        await login(username, password);
      } catch (err) {
        console.error('Login error:', err);
      }
    };

    return (
      <div style={{ maxWidth: '400px', margin: '2rem auto', padding: '2rem', border: '1px solid #ccc', borderRadius: '8px' }}>
        <h2>Login to HR Prototype</h2>
        {error && <p style={{ color: 'red' }}>{error}</p>}
        <form onSubmit={handleLogin}>
          <div style={{ marginBottom: '1rem' }}>
            <label htmlFor="username" style={{ display: 'block', marginBottom: '0.5rem' }}>Username:</label>
            <input
              type="text"
              id="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              style={{ width: '100%', padding: '0.5rem' }}
              required
            />
          </div>
          <div style={{ marginBottom: '1rem' }}>
            <label htmlFor="password" style={{ display: 'block', marginBottom: '0.5rem' }}>Password:</label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={{ width: '100%', padding: '0.5rem' }}
              required
            />
          </div>
          <button type="submit" style={{ width: '100%', padding: '0.75rem', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '4px' }}>
            Login
          </button>
        </form>
        <p style={{ marginTop: '1rem', fontSize: '0.9rem', color: '#666' }}>
          Demo: username: admin, password: password
        </p>
      </div>
    );
  };

  // Dashboard view
  const Dashboard = () => (
    <div>
      <h2>HR Dashboard</h2>
      <p>Welcome to the HR Prototype application, {userRole}!</p>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
        <div style={{ padding: '1rem', border: '1px solid #ccc', borderRadius: '8px' }}>
          <h3>Total Employees</h3>
          <p style={{ fontSize: '2rem', fontWeight: 'bold' }}>{employees.length}</p>
        </div>
        <div style={{ padding: '1rem', border: '1px solid #ccc', borderRadius: '8px' }}>
          <h3>Pending Requests</h3>
          <p style={{ fontSize: '2rem', fontWeight: 'bold' }}>5</p>
        </div>
        <div style={{ padding: '1rem', border: '1px solid #ccc', borderRadius: '8px' }}>
          <h3>Open Positions</h3>
          <p style={{ fontSize: '2rem', fontWeight: 'bold' }}>3</p>
        </div>
      </div>
    </div>
  );

  // Admin Dashboard
  const AdminDashboard = () => (
    <div>
      <h2>Admin Dashboard</h2>
      <p>Administrative functions and system management.</p>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1rem' }}>
        <div style={{ padding: '1rem', border: '1px solid #ccc', borderRadius: '8px' }}>
          <h3>System Management</h3>
          <ul>
            <li>User Management</li>
            <li>Role Configuration</li>
            <li>System Settings</li>
          </ul>
        </div>
        <div style={{ padding: '1rem', border: '1px solid #ccc', borderRadius: '8px' }}>
          <h3>Data Management</h3>
          <ul>
            <li>Database Backup</li>
            <li>Data Export</li>
            <li>Audit Logs</li>
          </ul>
        </div>
        <div style={{ padding: '1rem', border: '1px solid #ccc', borderRadius: '8px' }}>
          <h3>Reporting</h3>
          <ul>
            <li>Generate Reports</li>
            <li>Analytics Dashboard</li>
            <li>Compliance Checks</li>
          </ul>
        </div>
      </div>
    </div>
  );

  // Analytics Dashboard
  const Analytics = () => (
    <div>
      <h2>Analytics Dashboard</h2>
      <p>Key metrics and insights for HR decision making.</p>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1rem' }}>
        <div style={{ padding: '1rem', border: '1px solid #ccc', borderRadius: '8px' }}>
          <h3>Workforce Metrics</h3>
          <ul>
            <li>Headcount: {employees.length}</li>
            <li>Turnover Rate: 8.5%</li>
            <li>Average Tenure: 3.2 years</li>
          </ul>
        </div>
        <div style={{ padding: '1rem', border: '1px solid #ccc', borderRadius: '8px' }}>
          <h3>Recruitment Analytics</h3>
          <ul>
            <li>Time to Hire: 24 days</li>
            <li>Offer Acceptance: 92%</li>
            <li>Open Positions: 3</li>
          </ul>
        </div>
        <div style={{ padding: '1rem', border: '1px solid #ccc', borderRadius: '8px' }}>
          <h3>Absence Trends</h3>
          <ul>
            <li>Sick Days: 45 this month</li>
            <li>Vacation Days: 120 used</li>
            <li>Absenteeism Rate: 2.1%</li>
          </ul>
        </div>
      </div>
    </div>
  );

  // Employees view
  const EmployeesView = () => (
    <div>
      <h2>Employees</h2>
      <button onClick={loadEmployees} style={{ marginBottom: '1rem' }}>
        Refresh Data
      </button>
      {loading && <p>Loading...</p>}
      {error && <p style={{ color: 'red' }}>Error: {error}</p>}
      <div style={{ display: 'grid', gap: '1rem' }}>
        {employees.map(employee => (
          <div key={employee.id} style={{ padding: '1rem', border: '1px solid #ccc', borderRadius: '8px' }}>
            <h3>{employee.name}</h3>
            <p>Position: {employee.position}</p>
            <p>ID: {employee.id}</p>
          </div>
        ))}
      </div>
    </div>
  );

  // Help view
  const HelpView = () => (
    <div>
      <h2>Help & Documentation</h2>
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        <h3>Features</h3>
        <ul>
          <li><strong>Dashboard:</strong> Overview of key metrics and statistics</li>
          <li><strong>Employees:</strong> View and manage employee information</li>
          <li><strong>Positions:</strong> Manage job positions and roles</li>
          <li><strong>Applications:</strong> Handle job applications from candidates</li>
          <li><strong>Absences:</strong> Process and approve absence requests</li>
        </ul>

        <h3>Getting Started</h3>
        <ol>
          <li>Navigate using the menu above</li>
          <li>Use the dashboard for an overview</li>
          <li>Click "Refresh Data" to load current information</li>
          <li>All changes are automatically saved</li>
        </ol>

        <h3>Settings</h3>
        <p>All configuration is managed through config.json file in the backend.</p>
      </div>
    </div>
  );

  // Render current view
  const renderView = () => {
    if (!isAuthenticated && currentView !== 'login') {
      return <Login />;
    }

    switch (currentView) {
      case 'login':
        return <Login />;
      case 'dashboard':
        return <Dashboard />;
      case 'employees':
        return <EmployeesView />;
      case 'admin':
        return userRole === 'admin' ? <AdminDashboard /> : <Dashboard />;
      case 'analytics':
        return userRole === 'admin' ? <Analytics /> : <Dashboard />;
      case 'help':
        return <HelpView />;
      default:
        return <Dashboard />;
    }
  };

  // Load initial data
  useEffect(() => {
    const initializeApp = async () => {
      await loadConfig();
      await loadEmployees();
    };
    initializeApp();
  }, []);

  return (
    <div style={{ fontFamily: 'Arial, sans-serif', maxWidth: '1200px', margin: '0 auto', padding: '2rem' }}>
      <header style={{ textAlign: 'center', marginBottom: '2rem' }}>
        <h1>HR Prototype Application</h1>
        <p>Human Resources Management System</p>
      </header>

      <Navigation />
      <main>{renderView()}</main>

      <footer style={{ marginTop: '3rem', textAlign: 'center', color: '#666' }}>
        <p>HR Prototype v1.0.0 - {new Date().getFullYear()}</p>
      </footer>
    </div>
  );
}

// ==============================
// Finalization Block
// ==============================
// Purpose: Render the app and handle cleanup

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);