// ===============================================
// Component: ManagerTimeOff
// Purpose: Managers approve/deny time-off requests with filtering
// Standards: dev_standards.md compliant
// ===============================================
import React, { useState, useEffect } from "react";
import apiService from "../../services/apiService";

function ManagerTimeOff({ user }) {
  const [requests, setRequests] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    status: "",
    employee_id: "",
    request_type: "",
    date_from: "",
    date_to: ""
  });

  useEffect(() => {
    loadData();
  }, [user]);

  const loadData = async () => {
    try {
      // Load all time-off requests
      const requestsResponse = await apiService.get("/timeoff");
      setRequests(requestsResponse);

      // Load employees for display
      const employeesResponse = await apiService.get("/employees");
      setEmployees(employeesResponse);
    } catch (error) {
      console.error("Error loading data:", error);
    } finally {
      setLoading(false);
    }
  };

  const filteredRequests = requests.filter(request => {
    if (filters.status && request.status !== filters.status) {
      return false;
    }
    if (filters.employee_id && request.employee_id !== parseInt(filters.employee_id)) {
      return false;
    }
    if (filters.request_type && request.request_type !== filters.request_type) {
      return false;
    }
    if (filters.date_from && new Date(request.start_date) < new Date(filters.date_from)) {
      return false;
    }
    if (filters.date_to && new Date(request.end_date) > new Date(filters.date_to)) {
      return false;
    }
    return true;
  });

  const handleStatusUpdate = async (requestId, newStatus) => {
    try {
      await apiService.put(`/timeoff/${requestId}`, {
        status: newStatus,
        approver_id: user.id
      });
      loadData();
    } catch (error) {
      console.error("Error updating request:", error);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString();
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'approved': return 'bg-green-100 text-green-800';
      case 'denied': return 'bg-red-100 text-red-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getTypeColor = (type) => {
    switch (type) {
      case 'vacation': return 'bg-blue-100 text-blue-800';
      case 'sick': return 'bg-red-100 text-red-800';
      case 'personal': return 'bg-purple-100 text-purple-800';
      case 'other': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getEmployeeName = (employeeId) => {
    const employee = employees.find(emp => emp.id === employeeId);
    return employee ? employee.name : `Employee ${employeeId}`;
  };

  const clearFilters = () => {
    setFilters({
      status: "",
      employee_id: "",
      request_type: "",
      date_from: "",
      date_to: ""
    });
  };

  if (loading) {
    return (
      <div className="p-6">
        <div className="text-center">Loading time-off requests...</div>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Time-Off Request Management</h1>
        <p className="text-gray-600 mt-1">Review and manage employee time-off requests</p>
      </div>

      <div className="bg-white rounded-lg shadow-md border mb-6">
        <div className="px-6 py-4 border-b">
          <h2 className="text-lg font-semibold">Filters</h2>
        </div>

        <div className="px-6 py-4">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">
                Status
              </label>
              <select
                value={filters.status}
                onChange={(e) => setFilters({...filters, status: e.target.value})}
                className="w-full border border-gray-300 rounded-md px-2 py-1 text-sm"
              >
                <option value="">All Status</option>
                <option value="pending">Pending</option>
                <option value="approved">Approved</option>
                <option value="denied">Denied</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">
                Employee
              </label>
              <select
                value={filters.employee_id}
                onChange={(e) => setFilters({...filters, employee_id: e.target.value})}
                className="w-full border border-gray-300 rounded-md px-2 py-1 text-sm"
              >
                <option value="">All Employees</option>
                {employees.map(emp => (
                  <option key={emp.id} value={emp.id}>{emp.name}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">
                Type
              </label>
              <select
                value={filters.request_type}
                onChange={(e) => setFilters({...filters, request_type: e.target.value})}
                className="w-full border border-gray-300 rounded-md px-2 py-1 text-sm"
              >
                <option value="">All Types</option>
                <option value="vacation">Vacation</option>
                <option value="sick">Sick Leave</option>
                <option value="personal">Personal</option>
                <option value="other">Other</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">
                From Date
              </label>
              <input
                type="date"
                value={filters.date_from}
                onChange={(e) => setFilters({...filters, date_from: e.target.value})}
                className="w-full border border-gray-300 rounded-md px-2 py-1 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">
                To Date
              </label>
              <input
                type="date"
                value={filters.date_to}
                onChange={(e) => setFilters({...filters, date_to: e.target.value})}
                className="w-full border border-gray-300 rounded-md px-2 py-1 text-sm"
              />
            </div>
          </div>

          <div className="mt-3 flex justify-end">
            <button
              onClick={clearFilters}
              className="text-xs text-blue-600 hover:text-blue-800"
            >
              Clear Filters
            </button>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md border">
        <div className="px-6 py-4 border-b">
          <div className="flex justify-between items-center">
            <h2 className="text-lg font-semibold">Time-Off Requests</h2>
            <span className="text-sm text-gray-500">
              {filteredRequests.length} of {requests.length} requests
            </span>
          </div>
        </div>

        {filteredRequests.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-gray-500">No time-off requests match the selected filters.</p>
          </div>
        ) : (
          <div className="divide-y divide-gray-200">
            {filteredRequests.map((request) => (
              <div key={request.id} className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <h3 className="font-semibold text-gray-900">
                        {getEmployeeName(request.employee_id)}
                      </h3>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getTypeColor(request.request_type)}`}>
                        {request.request_type.charAt(0).toUpperCase() + request.request_type.slice(1)}
                      </span>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(request.status)}`}>
                        {request.status.charAt(0).toUpperCase() + request.status.slice(1)}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm text-gray-600">Duration:</p>
                        <p className="font-medium">
                          {formatDate(request.start_date)} → {formatDate(request.end_date)}
                        </p>
                      </div>

                      {request.reason && (
                        <div>
                          <p className="text-sm text-gray-600">Reason:</p>
                          <p className="font-medium">{request.reason}</p>
                        </div>
                      )}
                    </div>

                    <p className="text-xs text-gray-500 mt-2">
                      Submitted: {formatDate(request.created_at)}
                    </p>
                  </div>

                  <div className="ml-4">
                    {request.status === 'pending' && (
                      <div className="flex space-x-2">
                        <button
                          onClick={() => handleStatusUpdate(request.id, 'approved')}
                          className="bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded text-sm"
                        >
                          Approve
                        </button>
                        <button
                          onClick={() => handleStatusUpdate(request.id, 'denied')}
                          className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded text-sm"
                        >
                          Deny
                        </button>
                      </div>
                    )}

                    {request.status !== 'pending' && (
                      <div className="text-right">
                        <p className="text-xs text-gray-500">
                          {request.status.charAt(0).toUpperCase() + request.status.slice(1)}
                        </p>
                        {request.approver_id && (
                          <p className="text-xs text-gray-500">
                            by {getEmployeeName(request.approver_id)}
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default ManagerTimeOff;