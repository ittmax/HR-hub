import React, { useState, useEffect } from 'react';
import apiService from '../services/apiService';
import './EmployeeDashboard.css';

function EmployeeDashboard({ user }) {
  const [employees, setEmployees] = useState([]);
  const [positions, setPositions] = useState([]);
  const [absences, setAbsences] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState('overview');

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

  const handleSubmitAbsence = async (absenceData) => {
    try {
      await apiService.createAbsence(absenceData);
      loadData(); // Refresh data
      alert('Absence request submitted successfully!');
    } catch (err) {
      alert('Failed to submit absence request: ' + err.message);
    }
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner">Loading dashboard...</div>
      </div>
    );
  }

  return (
    <div className="employee-dashboard">
      <div className="dashboard-header">
        <h1>Employee Dashboard</h1>
        <p>Welcome, {user.username}! Role: {user.role}</p>
      </div>

      {error && (
        <div className="error-message">
          {error}
        </div>
      )}

      <div className="dashboard-tabs">
        <button
          className={activeTab === 'overview' ? 'active' : ''}
          onClick={() => setActiveTab('overview')}
        >
          Overview
        </button>
        <button
          className={activeTab === 'positions' ? 'active' : ''}
          onClick={() => setActiveTab('positions')}
        >
          Available Positions
        </button>
        <button
          className={activeTab === 'absences' ? 'active' : ''}
          onClick={() => setActiveTab('absences')}
        >
          My Absences
        </button>
        <button
          className={activeTab === 'request' ? 'active' : ''}
          onClick={() => setActiveTab('request')}
        >
          Request Time Off
        </button>
      </div>

      <div className="dashboard-content">
        {activeTab === 'overview' && (
          <div className="overview-section">
            <div className="stats-grid">
              <div className="stat-card">
                <h3>Total Employees</h3>
                <span className="stat-number">{employees.length}</span>
              </div>
              <div className="stat-card">
                <h3>Available Positions</h3>
                <span className="stat-number">{positions.length}</span>
              </div>
              <div className="stat-card">
                <h3>My Absences</h3>
                <span className="stat-number">{absences.length}</span>
              </div>
              <div className="stat-card">
                <h3>Pending Requests</h3>
                <span className="stat-number">
                  {absences.filter(a => a.status === 'pending').length}
                </span>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'positions' && (
          <div className="positions-section">
            <h2>Available Positions</h2>
            <div className="positions-grid">
              {positions.map(position => (
                <div key={position.id} className="position-card">
                  <h3>{position.title}</h3>
                  <p className="department">{position.department}</p>
                  <p className="description">{position.description}</p>
                  <p className="salary">{position.salary_range}</p>
                  <button
                    onClick={() => window.location.href = '/applications'}
                    className="apply-button"
                  >
                    Apply Now
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'absences' && (
          <div className="absences-section">
            <h2>My Absence Requests</h2>
            <div className="absences-list">
              {absences.map(absence => (
                <div key={absence.id} className="absence-item">
                  <div className="absence-info">
                    <span className="date-range">
                      {new Date(absence.start_date).toLocaleDateString()} - {new Date(absence.end_date).toLocaleDateString()}
                    </span>
                    <span className="reason">{absence.reason}</span>
                    <span className={`status ${absence.status.toLowerCase()}`}>
                      {absence.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'request' && (
          <div className="request-section">
            <h2>Request Time Off</h2>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const formData = new FormData(e.target);
                handleSubmitAbsence({
                  start_date: formData.get('start_date'),
                  end_date: formData.get('end_date'),
                  reason: formData.get('reason')
                });
              }}
              className="absence-form"
            >
              <div className="form-group">
                <label>Start Date:</label>
                <input type="date" name="start_date" required />
              </div>
              <div className="form-group">
                <label>End Date:</label>
                <input type="date" name="end_date" required />
              </div>
              <div className="form-group">
                <label>Reason:</label>
                <textarea
                  name="reason"
                  placeholder="Enter reason for absence"
                  required
                />
              </div>
              <button type="submit" className="submit-button">
                Submit Request
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}

export default EmployeeDashboard;