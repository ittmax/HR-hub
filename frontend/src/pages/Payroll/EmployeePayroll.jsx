// ===============================================
// Component: EmployeePayroll
// Purpose: Employees view payroll records
// Standards: dev_standards.md compliant
// ===============================================
import React, { useState, useEffect } from "react";
import apiService from "../../services/apiService";

function EmployeePayroll() {
  const [records, setRecords] = useState([]);

  useEffect(() => {
    apiService.get("/payroll").then(setRecords);
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold mb-4">My Payroll Records</h1>
      <table className="border-collapse border w-full">
        <thead>
          <tr>
            <th className="border px-2">Pay Date</th>
            <th className="border px-2">Pay Period</th>
            <th className="border px-2">Gross</th>
            <th className="border px-2">Deductions</th>
            <th className="border px-2">Net</th>
          </tr>
        </thead>
        <tbody>
          {records.map((r) => (
            <tr key={r.id}>
              <td className="border px-2">{r.pay_date}</td>
              <td className="border px-2">{r.pay_period}</td>
              <td className="border px-2">${r.gross_pay.toFixed(2)}</td>
              <td className="border px-2">${r.deductions.toFixed(2)}</td>
              <td className="border px-2 font-bold">${r.net_pay.toFixed(2)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default EmployeePayroll;