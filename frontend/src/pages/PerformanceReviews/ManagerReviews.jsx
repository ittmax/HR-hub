// ===============================================
// Component: ManagerReviews
// Purpose: Managers create and manage performance reviews
// Standards: dev_standards.md compliant
// ===============================================
import React, { useState, useEffect } from "react";
import apiService from "../../services/apiService";

function ManagerReviews({ user }) {
  const [reviews, setReviews] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    employee_id: "",
    rating: "",
    date_from: "",
    date_to: ""
  });
  const [formData, setFormData] = useState({
    employee_id: "",
    rating: 5,
    comments: "",
    goals: ""
  });

  useEffect(() => {
    loadData();
  }, [user]);

  const loadData = async () => {
    try {
      // Load reviews given by this manager
      const reviewsResponse = await apiService.get(`/reviews?reviewer_id=${user.id}`);
      setReviews(reviewsResponse);

      // Load employees for dropdown
      const employeesResponse = await apiService.get("/employees");
      setEmployees(employeesResponse);
    } catch (error) {
      console.error("Error loading data:", error);
    } finally {
      setLoading(false);
    }
  };

  const filteredReviews = reviews.filter(review => {
    if (filters.employee_id && review.employee_id !== parseInt(filters.employee_id)) {
      return false;
    }
    if (filters.rating && review.rating !== parseInt(filters.rating)) {
      return false;
    }
    if (filters.date_from && new Date(review.review_date) < new Date(filters.date_from)) {
      return false;
    }
    if (filters.date_to && new Date(review.review_date) > new Date(filters.date_to)) {
      return false;
    }
    return true;
  });

  const clearFilters = () => {
    setFilters({
      employee_id: "",
      rating: "",
      date_from: "",
      date_to: ""
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await apiService.post("/reviews", {
        ...formData,
        reviewer_id: user.id,
        employee_id: parseInt(formData.employee_id)
      });

      setFormData({
        employee_id: "",
        rating: 5,
        comments: "",
        goals: ""
      });
      setShowForm(false);
      loadData();
    } catch (error) {
      console.error("Error creating review:", error);
    }
  };

  const handleUpdate = async (reviewId, updates) => {
    try {
      await apiService.put(`/reviews/${reviewId}`, updates);
      loadData();
    } catch (error) {
      console.error("Error updating review:", error);
    }
  };

  const handleDelete = async (reviewId) => {
    if (window.confirm("Are you sure you want to delete this review?")) {
      try {
        await apiService.delete(`/reviews/${reviewId}`);
        loadData();
      } catch (error) {
        console.error("Error deleting review:", error);
      }
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString();
  };

  const renderStars = (rating) => {
    return '★'.repeat(rating) + '☆'.repeat(5 - rating);
  };

  if (loading) {
    return (
      <div className="p-6">
        <div className="text-center">Loading...</div>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="mb-6 flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Performance Reviews</h1>
          <p className="text-gray-600 mt-1">Create and manage employee performance reviews</p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg"
        >
          {showForm ? "Cancel" : "Create New Review"}
        </button>
      </div>

      {showForm && (
        <div className="bg-white rounded-lg shadow-md p-6 mb-6 border">
          <h2 className="text-lg font-semibold mb-4">Create New Performance Review</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Employee
              </label>
              <select
                value={formData.employee_id}
                onChange={(e) => setFormData({...formData, employee_id: e.target.value})}
                className="w-full border border-gray-300 rounded-md px-3 py-2"
                required
              >
                <option value="">Select Employee</option>
                {employees.map(emp => (
                  <option key={emp.id} value={emp.id}>{emp.name}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Rating (1-5)
              </label>
              <select
                value={formData.rating}
                onChange={(e) => setFormData({...formData, rating: parseInt(e.target.value)})}
                className="w-full border border-gray-300 rounded-md px-3 py-2"
                required
              >
                {[1,2,3,4,5].map(rating => (
                  <option key={rating} value={rating}>{rating} Star{rating !== 1 ? 's' : ''}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Comments
              </label>
              <textarea
                value={formData.comments}
                onChange={(e) => setFormData({...formData, comments: e.target.value})}
                className="w-full border border-gray-300 rounded-md px-3 py-2 h-24"
                placeholder="Enter performance comments..."
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Performance Goals
              </label>
              <textarea
                value={formData.goals}
                onChange={(e) => setFormData({...formData, goals: e.target.value})}
                className="w-full border border-gray-300 rounded-md px-3 py-2 h-24"
                placeholder="Enter performance goals and objectives..."
              />
            </div>

            <div className="flex justify-end space-x-3">
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
              >
                Create Review
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="bg-white rounded-lg shadow-md border">
        <div className="px-6 py-4 border-b">
          <div className="flex justify-between items-center">
            <h2 className="text-lg font-semibold">Review History</h2>
            <span className="text-sm text-gray-500">
              {filteredReviews.length} of {reviews.length} reviews
            </span>
          </div>
        </div>

        {/* Filters */}
        <div className="px-6 py-4 border-b bg-gray-50">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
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
                Rating
              </label>
              <select
                value={filters.rating}
                onChange={(e) => setFilters({...filters, rating: e.target.value})}
                className="w-full border border-gray-300 rounded-md px-2 py-1 text-sm"
              >
                <option value="">All Ratings</option>
                {[1,2,3,4,5].map(rating => (
                  <option key={rating} value={rating}>{rating} Star{rating !== 1 ? 's' : ''}</option>
                ))}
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

        {reviews.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-gray-500">No reviews created yet.</p>
          </div>
        ) : (
          <div className="divide-y divide-gray-200">
            {filteredReviews.map((review) => {
              const employee = employees.find(emp => emp.id === review.employee_id);
              return (
                <div key={review.id} className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="font-semibold text-gray-900">
                        Review for {employee?.name || `Employee ${review.employee_id}`}
                      </h3>
                      <div className="flex items-center mt-1">
                        <span className="text-yellow-500 text-lg mr-2">
                          {renderStars(review.rating)}
                        </span>
                        <span className="text-sm text-gray-600">
                          {formatDate(review.review_date)}
                        </span>
                      </div>
                    </div>
                    <div className="flex space-x-2">
                      <button
                        onClick={() => handleDelete(review.id)}
                        className="text-red-600 hover:text-red-800 text-sm"
                      >
                        Delete
                      </button>
                    </div>
                  </div>

                  {review.comments && (
                    <div className="mb-3">
                      <h4 className="font-medium text-gray-900 mb-1">Comments:</h4>
                      <p className="text-gray-700 bg-gray-50 p-2 rounded text-sm">
                        {review.comments}
                      </p>
                    </div>
                  )}

                  {review.goals && (
                    <div className="mb-3">
                      <h4 className="font-medium text-gray-900 mb-1">Goals:</h4>
                      <p className="text-gray-700 bg-blue-50 p-2 rounded text-sm">
                        {review.goals}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

export default ManagerReviews;