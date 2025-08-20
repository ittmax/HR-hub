// =========================================================
// File: EmployeeDashboard.jsx
// Purpose: Employee dashboard page with stats, forms, and interactive elements for HR Prototype
// Target: Windows (local dev) → future Linux/WSL
// Config: API endpoints and styling pulled from environment configuration
// Standards: See dev_standards.md
// =========================================================

import React, { useState, useEffect } from 'react';
import {
  Calendar,
  Clock,
  FileText,
  Briefcase,
  Plus,
  TrendingUp,
  Users,
  AlertCircle
} from 'lucide-react';
import MainLayout from '../components/layout/MainLayout';

// ==============================
// Setup Block
// ==============================
// Purpose: Define component imports and configuration

const EmployeeDashboard = ({ user }) => {
  const [stats, setStats] = useState({
    vacationDays: 15,
    pendingRequests: 2,
    applications: 3,
    availablePositions: 8
  });
  const [recentActivity, setRecentActivity] = useState([
    { id: 1, type: 'absence', status: 'approved', date: '2024-01-15', message: 'Vacation request approved' },
    { id: 2, type: 'application', status: 'pending', date: '2024-01-12', message: 'Application submitted for Senior Developer' },
    { id: 3, type: 'absence', status: 'submitted', date: '2024-01-10', message: 'Sick leave request submitted' }
  ]);
  const [showAbsenceForm, setShowAbsenceForm] = useState(false);
  const [loading, setLoading] = useState(false);

  // ==============================
  // Main Logic Block
  // ==============================
  // Purpose: Handle dashboard data and form submissions

  const handleAbsenceSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData(e.target);
    const absenceData = {
      start_date: formData.get('start_date'),
      end_date: formData.get('end_date'),
      reason: formData.get('reason'),
      employee_id: 1 // Current user ID
    };

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));

      // Add to recent activity
      const newActivity = {
        id: Date.now(),
        type: 'absence',
        status: 'submitted',
        date: new Date().toISOString().split('T')[0],
        message: `Absence request submitted (${absenceData.reason})`
      };

      setRecentActivity(prev => [newActivity, ...prev]);
      setShowAbsenceForm(false);
      setStats(prev => ({ ...prev, pendingRequests: prev.pendingRequests + 1 }));

      alert('Absence request submitted successfully!');
    } catch (error) {
      alert('Failed to submit absence request: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  // ==============================
  // Finalization Block
  // ==============================
  // Purpose: Render the employee dashboard component

  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              Welcome back, {user?.username || 'Employee'}! 👋
            </h1>
            <p className="text-gray-600 mt-1">
              Here's what's happening with your HR information today.
            </p>
          </div>
          <div className="text-right">
            <p className="text-sm text-gray-500">Current Role</p>
            <p className="font-semibold text-primary-600">Employee</p>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow-sm p-6 card-shadow hover:shadow-md transition-shadow">
          <div className="flex items-center">
            <div className="p-3 bg-green-100 rounded-lg">
              <Calendar className="h-6 w-6 text-green-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Vacation Days</p>
              <p className="text-2xl font-bold text-gray-900">{stats.vacationDays}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6 card-shadow hover:shadow-md transition-shadow">
          <div className="flex items-center">
            <div className="p-3 bg-yellow-100 rounded-lg">
              <Clock className="h-6 w-6 text-yellow-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Pending Requests</p>
              <p className="text-2xl font-bold text-gray-900">{stats.pendingRequests}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6 card-shadow hover:shadow-md transition-shadow">
          <div className="flex items-center">
            <div className="p-3 bg-blue-100 rounded-lg">
              <FileText className="h-6 w-6 text-blue-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Applications</p>
              <p className="text-2xl font-bold text-gray-900">{stats.applications}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6 card-shadow hover:shadow-md transition-shadow">
          <div className="flex items-center">
            <div className="p-3 bg-purple-100 rounded-lg">
              <Briefcase className="h-6 w-6 text-purple-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Available Positions</p>
              <p className="text-2xl font-bold text-gray-900">{stats.availablePositions}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900">Quick Actions</h2>
            <button
              onClick={() => setShowAbsenceForm(!showAbsenceForm)}
              className="inline-flex items-center px-4 py-2 bg-primary-600 text-white text-sm font-medium rounded-lg hover:bg-primary-700 transition-colors"
            >
              <Plus className="h-4 w-4 mr-2" />
              {showAbsenceForm ? 'Cancel Request' : 'Request Time Off'}
            </button>
          </div>

          {!showAbsenceForm ? (
            <div className="space-y-3">
              <button className="w-full text-left p-3 rounded-lg border border-gray-200 hover:border-primary-300 hover:bg-primary-50 transition-colors">
                <div className="flex items-center">
                  <Calendar className="h-5 w-5 text-gray-600 mr-3" />
                  <div>
                    <p className="font-medium text-gray-900">Request Time Off</p>
                    <p className="text-sm text-gray-500">Submit a new absence request</p>
                  </div>
                </div>
              </button>

              <button className="w-full text-left p-3 rounded-lg border border-gray-200 hover:border-primary-300 hover:bg-primary-50 transition-colors">
                <div className="flex items-center">
                  <FileText className="h-5 w-5 text-gray-600 mr-3" />
                  <div>
                    <p className="font-medium text-gray-900">View Applications</p>
                    <p className="text-sm text-gray-500">Check status of your job applications</p>
                  </div>
                </div>
              </button>

              <button className="w-full text-left p-3 rounded-lg border border-gray-200 hover:border-primary-300 hover:bg-primary-50 transition-colors">
                <div className="flex items-center">
                  <Briefcase className="h-5 w-5 text-gray-600 mr-3" />
                  <div>
                    <p className="font-medium text-gray-900">Browse Positions</p>
                    <p className="text-sm text-gray-500">Explore available job opportunities</p>
                  </div>
                </div>
              </button>
            </div>
          ) : (
            <form onSubmit={handleAbsenceSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Start Date
                  </label>
                  <input
                    type="date"
                    name="start_date"
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    End Date
                  </label>
                  <input
                    type="date"
                    name="end_date"
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Reason
                </label>
                <select
                  name="reason"
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                >
                  <option value="">Select a reason</option>
                  <option value="vacation">Vacation</option>
                  <option value="sick">Sick Leave</option>
                  <option value="personal">Personal Leave</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div className="flex space-x-3">
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  {loading ? 'Submitting...' : 'Submit Request'}
                </button>
                <button
                  type="button"
                  onClick={() => setShowAbsenceForm(false)}
                  className="px-4 py-2 text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </form>
          )}
        </div>

        {/* Recent Activity */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h2>
          <div className="space-y-3">
            {recentActivity.map((activity) => (
              <div key={activity.id} className="flex items-start space-x-3 p-3 rounded-lg bg-gray-50">
                <div className={`p-1 rounded-full ${
                  activity.status === 'approved' ? 'bg-green-100' :
                  activity.status === 'pending' ? 'bg-yellow-100' :
                  activity.status === 'submitted' ? 'bg-blue-100' :
                  'bg-gray-100'
                }`}>
                  {activity.type === 'absence' ? (
                    <Calendar className={`h-4 w-4 ${
                      activity.status === 'approved' ? 'text-green-600' :
                      activity.status === 'pending' ? 'text-yellow-600' :
                      activity.status === 'submitted' ? 'text-blue-600' :
                      'text-gray-600'
                    }`} />
                  ) : (
                    <FileText className={`h-4 w-4 ${
                      activity.status === 'approved' ? 'text-green-600' :
                      activity.status === 'pending' ? 'text-yellow-600' :
                      activity.status === 'submitted' ? 'text-blue-600' :
                      'text-gray-600'
                    }`} />
                  )}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">{activity.message}</p>
                  <p className="text-xs text-gray-500">{activity.date}</p>
                </div>
                <span className={`px-2 py-1 text-xs rounded-full ${
                  activity.status === 'approved' ? 'bg-green-100 text-green-800' :
                  activity.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                  activity.status === 'submitted' ? 'bg-blue-100 text-blue-800' :
                  'bg-gray-100 text-gray-800'
                }`}>
                  {activity.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmployeeDashboard;