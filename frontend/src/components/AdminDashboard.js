import React, { useState, useEffect } from 'react';
import apiService from '../services/apiService';
import './AdminDashboard.css';

function AdminDashboard({ user }) {
  const [employees, setEmployees] = useState([]);
  const [positions, setPositions] = useState([]);
  const [absences, setAbsences] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState('employees');

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    setError('');
    try {
      const [employeesRes, positionsRes, absencesRes] = await Promise.all([
        apiService.getEmployees(),
        apiService.getPositions(),
        apiService.getAbsences()
      ]);

      setEmployees(employeesRes.employees || []);
      setPositions(positionsRes.positions || []);
      setAbsences(absencesRes.absences || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateEmployee = async (employeeData) => {
    try {
      await apiService.createEmployee(employeeData);
      loadData();
      alert('Employee created successfully!');
    } catch (err) {
      alert('Failed to create employee: ' + err.message);
    }
  };

  const handleCreatePosition = async (positionData) => {
    try {
      await apiService.createPosition(positionData);
      loadData();
      alert('Position created successfully!');
    } catch (err) {
      alert('Failed to create position: ' + err.message);
    }
  };

  const handleApproveAbsence = async (absenceId, approved) => {
    try {
      await apiService.updateAbsence(absenceId, {
        status: approved ? 'approved' : 'rejected'
      });
      loadData();
      alert(`Absence ${approved ? 'approved' : 'rejected'} successfully!`);
    } catch (err) {
      alert('Failed to update absence: ' + err.message);
    }
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner">Loading admin dashboard...</div>
      </div>
    );
  }

  return (
    <div className="admin-dashboard">
      <div className="dashboard-header">
        <h1>Admin Dashboard</h1>
        <p>Welcome, {user.username}! (Administrator)</p>
      </div>

      {error && (
        <div className="error-message">
          {error}
        </div>
      )}

      <div className="dashboard-tabs">
        <button
          className={activeTab === 'employees' ? 'active' : ''}
          onClick={() => setActiveTab('employees')}
        >
          Manage Employees
        </button>
        <button
          className={activeTab === 'positions' ? 'active' : ''}
          onClick={() => setActiveTab('positions')}
        >
          Manage Positions
        </button>
        <button
          className={activeTab === 'absences' ? 'active' : ''}
          onClick={() => setActiveTab('absences')}
        >
          Approve Absences
        </button>
        <button
          className={activeTab === 'stats' ? 'active' : ''}
          onClick={() => setActiveTab('stats')}
        >
          Statistics
        </button>
      </div>

      <div className="dashboard-content">
        {activeTab === 'employees' && (
          <div className="employees-section">
            <div className="section-header">
              <h2>Manage Employees</h2>
              <button
                onClick={() => {
                  const name = prompt('Enter employee name:');
                  const email = prompt('Enter employee email:');
                  if (name && email) {
                    handleCreateEmployee({
                      name,
                      email,
                      position_id: 1,
                      phone: ''
                    });
                  }
                }}
                className="create-button"
              >
                Add Employee
              </button>
            </div>

            <div className="employees-grid">
              {employees.map(employee => (
                <div key={employee.id} className="employee-card">
                  <h3>{employee.name}</h3>
                  <p><strong>Email:</strong> {employee.email}</p>
                  <p><strong>Phone:</strong> {employee.phone || 'N/A'}</p>
                  <p><strong>Status:</strong>
                    <span className={employee.is_active ? 'active' : 'inactive'}>
                      {employee.is_active ? 'Active' : 'Inactive'}
                    </span>
                  </p>
                  <p><strong>Hire Date:</strong> {new Date(employee.hire_date).toLocaleDateString()}</p>
                  <div className="employee-actions">
                    <button className="edit-button">Edit</button>
                    <button className="delete-button">Delete</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'positions' && (
          <div className="positions-section">
            <div className="section-header">
              <h2>Manage Positions</h2>
              <button
                onClick={() => {
                  const title = prompt('Enter position title:');
                  const department = prompt('Enter department:');
                  if (title && department) {
                    handleCreatePosition({
                      title,
                      department,
                      description: '',
                      salary_range: ''
                    });
                  }
                }}
                className="create-button"
              >
                Add Position
              </button>
            </div>

            <div className="positions-grid">
              {positions.map(position => (
                <div key={position.id} className="position-card">
                  <h3>{position.title}</h3>
                  <p><strong>Department:</strong> {position.department}</p>
                  <p><strong>Description:</strong> {position.description || 'No description'}</p>
                  <p><strong>Salary Range:</strong> {position.salary_range || 'Not specified'}</p>
                  <div className="position-actions">
                    <button className="edit-button">Edit</button>
                    <button className="delete-button">Delete</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'absences' && (
          <div className="absences-section">
            <h2>Approve Absence Requests</h2>
            <div className="absences-list">
              {absences.filter(absence => absence.status === 'pending').map(absence => (
                <div key={absence.id} className="absence-item pending">
                  <div className="absence-info">
                    <h4>Employee ID: {absence.employee_id}</h4>
                    <p><strong>Date Range:</strong> {new Date(absence.start_date).toLocaleDateString()} - {new Date(absence.end_date).toLocaleDateString()}</p>
                    <p><strong>Reason:</strong> {absence.reason}</p>
                    <p><strong>Status:</strong> <span className="status pending">{absence.status}</span></p>
                  </div>
                  <div className="absence-actions">
                    <button
                      onClick={() => handleApproveAbsence(absence.id, true)}
                      className="approve-button"
                    >
                      Approve
                    </button>
                    <button
                      onClick={() => handleApproveAbsence(absence.id, false)}
                      className="reject-button"
                    >
                      Reject
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'stats' && (
          <div className="stats-section">
            <h2>HR Statistics</h2>
            <div className="stats-grid">
              <div className="stat-card">
                <h3>Total Employees</h3>
                <span className="stat-number">{employees.length}</span>
              </div>
              <div className="stat-card">
                <h3>Active Employees</h3>
                <span className="stat-number">
                  {employees.filter(emp => emp.is_active).length}
                </span>
              </div>
              <div className="stat-card">
                <h3>Available Positions</h3>
                <span className="stat-number">{positions.length}</span>
              </div>
              <div className="stat-card">
                <h3>Pending Absences</h3>
                <span className="stat-number">
                  {absences.filter(abs => abs.status === 'pending').length}
                </span>
              </div>
              <div className="stat-card">
                <h3>Approved Absences</h3>
                <span className="stat-number">
                  {absences.filter(abs => abs.status === 'approved').length}
                </span>
              </div>
              <div className="stat-card">
                <h3>Rejected Absences</h3>
                <span className="stat-number">
                  {absences.filter(abs => abs.status === 'rejected').length}
                </span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default AdminDashboard;