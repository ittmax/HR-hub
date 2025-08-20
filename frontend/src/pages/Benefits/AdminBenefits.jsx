// ===============================================
// Component: AdminBenefits
// Purpose: HR/Admins manage benefits
// Standards: dev_standards.md compliant
// ===============================================
import React, { useState, useEffect } from "react";
import apiService from "../../services/apiService";

function AdminBenefits() {
  const [benefits, setBenefits] = useState([]);
  const [form, setForm] = useState({ name: "", description: "", effective_date: "" });

  useEffect(() => {
    apiService.get("/benefits").then(setBenefits);
  }, []);

  const create = async () => {
    await apiService.post("/benefits/create", form);
    const updated = await apiService.get("/benefits");
    setBenefits(updated);
  };

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold mb-4">Benefits Management</h1>
      <input placeholder="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="border p-2 mb-2 w-full" />
      <input placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="border p-2 mb-2 w-full" />
      <input type="date" value={form.effective_date} onChange={(e) => setForm({ ...form, effective_date: e.target.value })} className="border p-2 mb-2 w-full" />
      <button onClick={create} className="bg-blue-600 text-white px-4 py-2 rounded">Create</button>

      <h2 className="text-lg font-bold mt-6">Defined Benefits</h2>
      <ul>
        {benefits.map((b) => (
          <li key={b.id} className="border p-2 mb-2">{b.name} — {b.description}</li>
        ))}
      </ul>
    </div>
  );
}

export default AdminBenefits;