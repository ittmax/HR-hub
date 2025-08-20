// ===============================================
// Component: EmployeeBenefits
// Purpose: Employees view & enroll in benefits
// Standards: dev_standards.md compliant
// ===============================================
import React, { useState, useEffect } from "react";
import apiService from "../../services/apiService";

function EmployeeBenefits() {
  const [benefits, setBenefits] = useState([]);

  useEffect(() => {
    apiService.get("/benefits").then(setBenefits);
  }, []);

  const enroll = async (id) => {
    await apiService.post(`/benefits/enroll/${id}`);
    alert("Enrolled!");
  };

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold mb-4">Available Benefits</h1>
      <ul>
        {benefits.map((b) => (
          <li key={b.id} className="border p-2 mb-2 flex justify-between items-center">
            <div>
              <h2 className="font-semibold">{b.name}</h2>
              <p>{b.description}</p>
              <small>Effective: {new Date(b.effective_date).toLocaleDateString()}</small>
            </div>
            <button onClick={() => enroll(b.id)} className="bg-green-600 text-white px-3 py-1 rounded">
              Enroll
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default EmployeeBenefits;