// ===============================================
// Component: EmployeeCompliance
// Purpose: Employees view & acknowledge compliance docs
// Standards: dev_standards.md compliant
// ===============================================
import React, { useState, useEffect } from "react";
import apiService from "../../services/apiService";

function EmployeeCompliance() {
  const [docs, setDocs] = useState([]);

  useEffect(() => {
    apiService.get("/compliance").then(setDocs);
  }, []);

  const acknowledge = async (id) => {
    await apiService.post(`/compliance/ack/${id}`);
    alert("Acknowledged!");
  };

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold mb-4">Compliance Documents</h1>
      <ul>
        {docs.map((d) => (
          <li key={d.id} className="border p-2 mb-2 flex justify-between items-center">
            <span>{d.filename}</span>
            <div>
              <a href={`/uploads/compliance/${d.filename}`} target="_blank" rel="noreferrer" className="mr-2 text-blue-600">View</a>
              <button onClick={() => acknowledge(d.id)} className="bg-green-600 text-white px-3 py-1 rounded">Acknowledge</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default EmployeeCompliance;