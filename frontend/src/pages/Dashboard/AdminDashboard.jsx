// ===============================================
// Component: AdminDashboard
// Purpose: Admin dashboard with analytics and overview
// Standards: dev_standards.md compliant
// ===============================================
import React, { useState, useEffect } from "react";
import apiService from "../../services/apiService";

function AdminDashboard() {
  const [analytics, setAnalytics] = useState({});

  useEffect(() => {
    // Load analytics data
    apiService.get("/analytics/dashboard/summary").then(setAnalytics);
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Admin Dashboard</h1>

      {/* Analytics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="bg-blue-500 text-white p-4 rounded-lg">
          <h3 className="text-lg font-semibold">Total Employees</h3>
          <p className="text-2xl">{analytics.total_employees || 0}</p>
        </div>

        <div className="bg-yellow-500 text-white p-4 rounded-lg">
          <h3 className="text-lg font-semibold">Pending Time-Off</h3>
          <p className="text-2xl">{analytics.pending_time_off_requests || 0}</p>
        </div>

        <div className="bg-green-500 text-white p-4 rounded-lg">
          <h3 className="text-lg font-semibold">Pending Reviews</h3>
          <p className="text-2xl">{analytics.pending_performance_reviews || 0}</p>
        </div>

        <div className="bg-purple-500 text-white p-4 rounded-lg">
          <h3 className="text-lg font-semibold">Active Benefits</h3>
          <p className="text-2xl">{analytics.active_benefits || 0}</p>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-4 rounded-lg shadow">
          <h2 className="text-xl font-semibold mb-4">Quick Actions</h2>
          <div className="space-y-2">
            <a href="/admin/benefits" className="block bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
              Manage Benefits
            </a>
            <a href="/admin/compliance" className="block bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700">
              Upload Compliance Docs
            </a>
            <a href="/admin/payroll" className="block bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-700">
              Process Payroll
            </a>
          </div>
        </div>

        <div className="bg-white p-4 rounded-lg shadow">
          <h2 className="text-xl font-semibold mb-4">Recent Activity</h2>
          <p className="text-gray-600">Activity feed would go here...</p>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;