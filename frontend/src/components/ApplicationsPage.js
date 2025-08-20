import React, { useState, useEffect } from 'react';
import apiService from '../services/apiService';
import './ApplicationsPage.css';

function ApplicationsPage({ user }) {
  const [applications, setApplications] = useState([]);
  const [positions, setPositions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    setError('');
    try {
      const [applicationsRes, positionsRes] = await Promise.all([
        apiService.getApplications(),
        apiService.getPositions()
      ]);

      setApplications(applicationsRes.applications || []);
      setPositions(positionsRes.positions || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmitApplication = async (applicationData) => {
    try {
      await apiService.createApplication(applicationData);
      loadData();
      setShowForm(false);
      alert('Application submitted successfully!');
    } catch (err) {
      alert('Failed to submit application: ' + err.message);
    }
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner">Loading applications...</div>
      </div>
    );
  }

  return (
    <div className="applications-page">
      <div className="page-header">
        <h1>Job Applications</h1>
        <p>View available positions and submit applications</p>
      </div>

      {error && (
        <div className="error-message">
          {error}
        </div>
      )}

      <div className="applications-content">
        <div className="section-header">
          <h2>Available Positions</h2>
          {user.role === 'employee' && (
            <button
              onClick={() => setShowForm(!showForm)}
              className="create-button"
            >
              {showForm ? 'Cancel Application' : 'Apply for Position'}
            </button>
          )}
        </div>

        {showForm && (
          <div className="application-form-container">
            <h3>Submit Job Application</h3>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const formData = new FormData(e.target);
                handleSubmitApplication({
                  candidate_name: formData.get('candidate_name'),
                  email: formData.get('email'),
                  phone: formData.get('phone'),
                  position_id: parseInt(formData.get('position_id')),
                  resume_url: formData.get('resume_url')
                });
              }}
              className="application-form"
            >
              <div className="form-row">
                <div className="form-group">
                  <label>Full Name:</label>
                  <input
                    type="text"
                    name="candidate_name"
                    placeholder="Enter your full name"
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Email:</label>
                  <input
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Phone:</label>
                  <input
                    type="tel"
                    name="phone"
                    placeholder="Enter your phone number"
                  />
                </div>
                <div className="form-group">
                  <label>Position:</label>
                  <select name="position_id" required>
                    <option value="">Select a position</option>
                    {positions.map(position => (
                      <option key={position.id} value={position.id}>
                        {position.title} - {position.department}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label>Resume URL (optional):</label>
                <input
                  type="url"
                  name="resume_url"
                  placeholder="https://example.com/resume.pdf"
                />
              </div>

              <div className="form-actions">
                <button type="submit" className="submit-button">
                  Submit Application
                </button>
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="cancel-button"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        <div className="positions-grid">
          {positions.map(position => (
            <div key={position.id} className="position-card">
              <div className="position-header">
                <h3>{position.title}</h3>
                <span className="department-badge">{position.department}</span>
              </div>

              <p className="position-description">
                {position.description || 'No description available'}
              </p>

              <div className="position-details">
                <p><strong>Salary Range:</strong> {position.salary_range || 'Not specified'}</p>
              </div>

              {user.role === 'employee' && (
                <button
                  onClick={() => setShowForm(true)}
                  className="apply-button"
                >
                  Apply Now
                </button>
              )}
            </div>
          ))}
        </div>

        {user.role === 'admin' && (
          <div className="applications-section">
            <h2>Recent Applications</h2>
            <div className="applications-list">
              {applications.map(application => (
                <div key={application.id} className="application-item">
                  <div className="application-info">
                    <h4>{application.candidate_name}</h4>
                    <p><strong>Email:</strong> {application.email}</p>
                    <p><strong>Phone:</strong> {application.phone || 'Not provided'}</p>
                    <p><strong>Position ID:</strong> {application.position_id}</p>
                    <p><strong>Status:</strong>
                      <span className={`status ${application.status.toLowerCase()}`}>
                        {application.status}
                      </span>
                    </p>
                    <p><strong>Applied:</strong> {new Date(application.applied_date).toLocaleDateString()}</p>
                    {application.resume_url && (
                      <p><strong>Resume:</strong> <a href={application.resume_url} target="_blank" rel="noopener noreferrer">View Resume</a></p>
                    )}
                  </div>
                  <div className="application-actions">
                    <button className="approve-button">Approve</button>
                    <button className="reject-button">Reject</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default ApplicationsPage;