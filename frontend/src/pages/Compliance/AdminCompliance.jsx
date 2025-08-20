// ===============================================
// Component: AdminCompliance
// Purpose: HR/Admins upload compliance docs & track acknowledgments
// Standards: dev_standards.md compliant
// ===============================================
import React, { useState, useEffect } from "react";
import apiService from "../../services/apiService";

function AdminCompliance() {
  const [docs, setDocs] = useState([]);
  const [file, setFile] = useState(null);

  useEffect(() => {
    apiService.get("/compliance").then(setDocs);
  }, []);

  const upload = async () => {
    const formData = new FormData();
    formData.append("file", file);
    await apiService.post("/compliance/upload", formData, { headers: { "Content-Type": "multipart/form-data" } });
    const updated = await apiService.get("/compliance");
    setDocs(updated);
  };

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold mb-4">Compliance Management</h1>
      <input type="file" onChange={(e) => setFile(e.target.files[0])} className="mb-2" />
      <button onClick={upload} className="bg-blue-600 text-white px-4 py-2 rounded">Upload</button>

      <h2 className="text-lg font-bold mt-6">Uploaded Documents</h2>
      <ul>
        {docs.map((d) => (
          <li key={d.id} className="border p-2 mb-2">
            {d.filename} — Uploaded {new Date(d.upload_date).toLocaleDateString()}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default AdminCompliance;