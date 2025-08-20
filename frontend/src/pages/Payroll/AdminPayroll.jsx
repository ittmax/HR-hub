// ===============================================
// Component: AdminPayroll
// Purpose: HR/Admins create & view payroll records
// Standards: dev_standards.md compliant
// ===============================================
import React, { useState, useEffect } from "react";
import apiService from "../../services/apiService";

function AdminPayroll() {
  const [records, setRecords] = useState([]);
  const [form, setForm] = useState({ employee_id: "", pay_date: "", pay_period: "", gross_pay: 0, deductions: 0, net_pay: 0 });

  useEffect(() => {
    apiService.get("/payroll").then(setRecords);
  }, []);

  const submitRecord = async () => {
    await apiService.post("/payroll", form);
    const updated = await apiService.get("/payroll");
    setRecords(updated);
  };

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold mb-4">Payroll Management</h1>
      <div className="mb-4">
        <input type="number" placeholder="Employee ID" onChange={(e) => setForm({ ...form, employee_id: parseInt(e.target.value) })} className="border p-2 mr-2" />
        <input type="date" onChange={(e) => setForm({ ...form, pay_date: e.target.value })} className="border p-2 mr-2" />
        <input type="text" placeholder="Pay Period" onChange={(e) => setForm({ ...form, pay_period: e.target.value })} className="border p-2 mr-2" />
        <input type="number" placeholder="Gross" onChange={(e) => setForm({ ...form, gross_pay: parseFloat(e.target.value) })} className="border p-2 mr-2" />
        <input type="number" placeholder="Deductions" onChange={(e) => setForm({ ...form, deductions: parseFloat(e.target.value) })} className="border p-2 mr-2" />
        <input type="number" placeholder="Net" onChange={(e) => setForm({ ...form, net_pay: parseFloat(e.target.value) })} className="border p-2 mr-2" />
        <button onClick={submitRecord} className="bg-blue-600 text-white px-4 py-2 rounded">Add Payroll</button>
      </div>

      <table className="border-collapse border w-full">
        <thead>
          <tr>
            <th className="border px-2">Employee ID</th>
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
              <td className="border px-2">{r.employee_id}</td>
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

export default AdminPayroll;