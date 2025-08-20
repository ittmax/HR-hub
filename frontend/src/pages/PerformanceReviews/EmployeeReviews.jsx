// ===============================================
// Component: EmployeeReviews
// Purpose: Employees view their performance reviews
// Standards: dev_standards.md compliant
// ===============================================
import React, { useState, useEffect } from "react";
import apiService from "../../services/apiService";

function EmployeeReviews({ user }) {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadReviews();
  }, [user]);

  const loadReviews = async () => {
    try {
      const response = await apiService.get(`/reviews?employee_id=${user.id}`);
      setReviews(response);
    } catch (error) {
      console.error("Error loading reviews:", error);
    } finally {
      setLoading(false);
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
        <div className="text-center">Loading reviews...</div>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">My Performance Reviews</h1>
        <p className="text-gray-600 mt-1">View your performance reviews and feedback</p>
      </div>

      {reviews.length === 0 ? (
        <div className="text-center py-8">
          <p className="text-gray-500">No performance reviews available yet.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {reviews.map((review) => (
            <div key={review.id} className="bg-white rounded-lg shadow-md p-6 border">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <div className="flex items-center mb-2">
                    <span className="text-yellow-500 text-lg mr-2">
                      {renderStars(review.rating)}
                    </span>
                    <span className="text-sm text-gray-500">
                      Rating: {review.rating}/5
                    </span>
                  </div>
                  <p className="text-sm text-gray-600">
                    Review Date: {formatDate(review.review_date)}
                  </p>
                </div>
              </div>

              {review.comments && (
                <div className="mb-4">
                  <h3 className="font-semibold text-gray-900 mb-2">Comments:</h3>
                  <p className="text-gray-700 bg-gray-50 p-3 rounded">{review.comments}</p>
                </div>
              )}

              {review.goals && (
                <div className="mb-4">
                  <h3 className="font-semibold text-gray-900 mb-2">Performance Goals:</h3>
                  <p className="text-gray-700 bg-blue-50 p-3 rounded">{review.goals}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default EmployeeReviews;