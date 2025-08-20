// =========================================================
// File: AdminDashboard.jsx
// Purpose: Admin dashboard page with management tables, statistics, and administrative controls for HR Prototype
// Target: Windows (local dev) → future Linux/WSL
// Config: API endpoints and styling pulled from environment configuration
// Standards: See dev_standards.md
// =========================================================

import React, { useState, useEffect } from 'react';
import {
  Users,
  Briefcase,
  Calendar,
  FileText,
  TrendingUp,
  Plus,
  Search,
  Filter,
  MoreHorizontal,
  Eye,
  Edit,
  Trash2
} from 'lucide-react';

// ==============================
// Setup Block
// ==============================
// Purpose: Define component imports and configuration

const AdminDashboard = ({ user }) => {
  const [activeTab, setActiveTab] = useState('overview');
  const [employees, setEmployees] = useState([
    { id: 1, name: 'John Doe', email: 'john.doe@company.com', position: 'Software Developer', department: 'Engineering', status: 'active' },
    { id: 2, name: 'Jane Smith', email: 'jane.smith@company.com', position: 'Senior Developer', department: 'Engineering', status: 'active' },
    { id: 3, name: 'Bob Wilson', email: 'bob.wilson@company.com', position: 'HR Manager', department: 'Human Resources', status: 'active' },
    { id: 4, name: 'Alice Johnson', email: 'alice.johnson@company.com', position: 'Designer', department: 'Design', status: 'inactive' }
  ]);

  const [positions, setPositions] = useState([
    { id: 1, title: 'Software Developer', department: 'Engineering', applicants: 5, filled: true },
    { id: 2, title: 'Senior Developer', department: 'Engineering', applicants: 3, filled: false },
    { id: 3, title: 'HR Manager', department: 'Human Resources', applicants: 2, filled: true },
    { id: 4, title: 'UX Designer', department: 'Design', applicants: 1, filled: false }
  ]);

  const [absences, setAbsences] = useState([
    { id: 1, employee: 'John Doe', startDate: '2024-03-15', endDate: '2024-03-20', reason: 'Vacation', status: 'pending' },
    { id: 2, employee: 'Jane Smith', startDate: '2024-03-18', endDate: '2024-03-19', reason: 'Sick Leave', status: 'approved' },
    { id: 3, employee: 'Bob Wilson', startDate: '2024-03-25', endDate: '2024-03-27', reason: 'Conference', status: 'pending' }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  // ==============================
  // Main Logic Block
  // ==============================
  // Purpose: Handle dashboard data management and filtering

  const stats = {
    totalEmployees: employees.length,
    activeEmployees: employees.filter(emp => emp.status === 'active').length,
    openPositions: positions.filter(pos => !pos.filled).length,
    pendingAbsences: absences.filter(abs => abs.status === 'pending').length,
    totalApplications: positions.reduce((sum, pos) => sum + pos.applicants, 0)
  };

  const filteredEmployees = employees.filter(employee => {
    const matchesSearch = employee.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         employee.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         employee.position.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'all' || employee.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const handleStatusUpdate = (type, id, newStatus) => {
    if (type === 'employee') {
      setEmployees(prev => prev.map(emp =>
        emp.id === id ? { ...emp, status: newStatus } : emp
      ));
    } else if (type === 'absence') {
      setAbsences(prev => prev.map(abs =>
        abs.id === id ? { ...abs, status: newStatus } : abs
      ));
    }
    alert(`${type} status updated to ${newStatus}`);
  };

  // ==============================
  // Finalization Block
  // ==============================
  // Purpose: Render the admin dashboard component

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              Admin Dashboard 🏢
            </h1>
            <p className="text-gray-600 mt-1">
              Manage employees, positions, and system operations.
            </p>
          </div>
          <div className="text-right">
            <p className="text-sm text-gray-500">Administrator</p>
            <p className="font-semibold text-primary-600">{user?.username}</p>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
        <div className="bg-white rounded-lg shadow-sm p-6 card-shadow">
          <div className="flex items-center">
            <Users className="h-8 w-8 text-blue-600" />
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total Employees</p>
              <p className="text-2xl font-bold text-gray-900">{stats.totalEmployees}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6 card-shadow">
          <div className="flex items-center">
            <Users className="h-8 w-8 text-green-600" />
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Active Employees</p>
              <p className="text-2xl font-bold text-gray-900">{stats.activeEmployees}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6 card-shadow">
          <div className="flex items-center">
            <Briefcase className="h-8 w-8 text-purple-600" />
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Open Positions</p>
              <p className="text-2xl font-bold text-gray-900">{stats.openPositions}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6 card-shadow">
          <div className="flex items-center">
            <Calendar className="h-8 w-8 text-yellow-600" />
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Pending Absences</p>
              <p className="text-2xl font-bold text-gray-900">{stats.pendingAbsences}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6 card-shadow">
          <div className="flex items-center">
            <FileText className="h-8 w-8 text-indigo-600" />
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Applications</p>
              <p className="text-2xl font-bold text-gray-900">{stats.totalApplications}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="bg-white rounded-lg shadow-sm">
        <div className="border-b border-gray-200">
          <nav className="flex space-x-8 px-6">
            <button
              onClick={() => setActiveTab('overview')}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'overview'
                  ? 'border-primary-500 text-primary-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Overview
            </button>
            <button
              onClick={() => setActiveTab('employees')}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'employees'
                  ? 'border-primary-500 text-primary-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Employees
            </button>
            <button
              onClick={() => setActiveTab('positions')}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'positions'
                  ? 'border-primary-500 text-primary-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Positions
            </button>
            <button
              onClick={() => setActiveTab('absences')}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'absences'
                  ? 'border-primary-500 text-primary-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Absences
            </button>
          </nav>
        </div>

        <div className="p-6">
          {activeTab === 'overview' && (
            <div className="space-y-6">
              <h2 className="text-lg font-semibold text-gray-900">System Overview</h2>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-gray-50 rounded-lg p-6">
                  <h3 className="text-md font-medium text-gray-900 mb-4">Quick Actions</h3>
                  <div className="space-y-3">
                    <button className="w-full text-left p-3 bg-white rounded-lg hover:bg-gray-100 transition-colors">
                      <Plus className="h-5 w-5 inline mr-2" />
                      Add New Employee
                    </button>
                    <button className="w-full text-left p-3 bg-white rounded-lg hover:bg-gray-100 transition-colors">
                      <Plus className="h-5 w-5 inline mr-2" />
                      Create Position
                    </button>
                    <button className="w-full text-left p-3 bg-white rounded-lg hover:bg-gray-100 transition-colors">
                      <FileText className="h-5 w-5 inline mr-2" />
                      Review Applications
                    </button>
                  </div>
                </div>
                <div className="bg-gray-50 rounded-lg p-6">
                  <h3 className="text-md font-medium text-gray-900 mb-4">Recent Activity</h3>
                  <div className="space-y-2 text-sm">
                    <p className="text-gray-600">• New employee John Doe onboarded</p>
                    <p className="text-gray-600">• 3 new job applications received</p>
                    <p className="text-gray-600">• 2 absence requests approved</p>
                    <p className="text-gray-600">• System health check passed</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'employees' && (
            <div>
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-lg font-semibold text-gray-900">Employee Management</h2>
                <button className="bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 transition-colors">
                  <Plus className="h-4 w-4 inline mr-2" />
                  Add Employee
                </button>
              </div>

              {/* Search and Filter */}
              <div className="flex space-x-4 mb-4">
                <div className="flex-1 relative">
                  <Search className="h-5 w-5 absolute left-3 top-2.5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search employees..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                  />
                </div>
                <select
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                >
                  <option value="all">All Status</option>
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                </select>
              </div>

              {/* Employee Table */}
              <div className="bg-white rounded-lg border border-gray-200">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Employee</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Position</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Department</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {filteredEmployees.map((employee) => (
                      <tr key={employee.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div>
                            <div className="text-sm font-medium text-gray-900">{employee.name}</div>
                            <div className="text-sm text-gray-500">{employee.email}</div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{employee.position}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{employee.department}</td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`px-2 py-1 text-xs rounded-full ${
                            employee.status === 'active'
                              ? 'bg-green-100 text-green-800'
                              : 'bg-red-100 text-red-800'
                          }`}>
                            {employee.status}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                          <button className="text-primary-600 hover:text-primary-900 mr-3">
                            <Edit className="h-4 w-4" />
                          </button>
                          <button className="text-red-600 hover:text-red-900">
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'positions' && (
            <div>
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-lg font-semibold text-gray-900">Position Management</h2>
                <button className="bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 transition-colors">
                  <Plus className="h-4 w-4 inline mr-2" />
                  Add Position
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {positions.map((position) => (
                  <div key={position.id} className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-md transition-shadow">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900">{position.title}</h3>
                        <p className="text-gray-600">{position.department}</p>
                      </div>
                      <span className={`px-2 py-1 text-xs rounded-full ${
                        position.filled ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                      }`}>
                        {position.filled ? 'Filled' : 'Open'}
                      </span>
                    </div>

                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">
                        {position.applicants} applicants
                      </span>
                      <div className="flex space-x-2">
                        <button className="text-primary-600 hover:text-primary-900">
                          <Edit className="h-4 w-4" />
                        </button>
                        <button className="text-red-600 hover:text-red-900">
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'absences' && (
            <div>
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-lg font-semibold text-gray-900">Absence Management</h2>
                <span className="text-sm text-gray-600">
                  {stats.pendingAbsences} pending requests
                </span>
              </div>

              <div className="space-y-4">
                {absences.map((absence) => (
                  <div key={absence.id} className="bg-white rounded-lg border border-gray-200 p-6">
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold text-gray-900">{absence.employee}</h3>
                        <p className="text-gray-600">
                          {absence.startDate} to {absence.endDate}
                        </p>
                        <p className="text-sm text-gray-500 mt-1">{absence.reason}</p>
                      </div>
                      <div className="flex items-center space-x-3">
                        <span className={`px-3 py-1 text-sm rounded-full ${
                          absence.status === 'approved' ? 'bg-green-100 text-green-800' :
                          absence.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                          'bg-red-100 text-red-800'
                        }`}>
                          {absence.status}
                        </span>
                        {absence.status === 'pending' && (
                          <div className="flex space-x-2">
                            <button
                              onClick={() => handleStatusUpdate('absence', absence.id, 'approved')}
                              className="bg-green-600 text-white px-3 py-1 rounded text-sm hover:bg-green-700 transition-colors"
                            >
                              Approve
                            </button>
                            <button
                              onClick={() => handleStatusUpdate('absence', absence.id, 'rejected')}
                              className="bg-red-600 text-white px-3 py-1 rounded text-sm hover:bg-red-700 transition-colors"
                            >
                              Reject
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;