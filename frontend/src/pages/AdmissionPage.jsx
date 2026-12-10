import React, { useState } from "react";
import { Link } from "react-router-dom";
import api from "../api";
import { SCHOOL_CONFIG } from "../config";

const CLASSES = [
  "Nursery", "LKG", "UKG",
  "Class 1", "Class 2", "Class 3", "Class 4",
  "Class 5", "Class 6", "Class 7", "Class 8",
  "Class 9", "Class 10", "Class 11", "Class 12",
];

export default function AdmissionPage({ settings }) {
  const schoolName = settings?.schoolName || SCHOOL_CONFIG.NAME;
  const address = settings?.address || SCHOOL_CONFIG.ADDRESS;
  const phone = settings?.phone || SCHOOL_CONFIG.PHONE;

  const [form, setForm] = useState({
    fullName: "",
    parentName: "",
    className: "Class 1",
    phone: "",
    email: "",
    previousSchool: "",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [submittedMsg, setSubmittedMsg] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError("");
    setSubmittedMsg("");
    try {
      const res = await api.post("/enquiries", {
        type: "admission",
        ...form,
      });
      setSubmittedMsg(res.data.message);
      setForm({
        fullName: "",
        parentName: "",
        className: "Class 1",
        phone: "",
        email: "",
        previousSchool: "",
        message: "",
      });
    } catch (err) {
      setError(err.response?.data?.message || "Form submit karne mein error aaya.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="page-container">
      <div className="page-hero bg-navy text-white">
        <div className="container text-center narrow">
          <span className="pill">Session 2026–27 • Online Registration</span>
          <h1>{schoolName} — Admission Form</h1>
          <p className="lead-light">
            Nursery se Class 12 tak admission ke liye niche diya gaya online form bharein.
          </p>
        </div>
      </div>

      <div className="container section">
        <div className="dash-grid">
          <div className="card">
            <h3>Admission Guidelines & Documents</h3>
            <ul className="check-list">
              <li>Student Birth Certificate (Photocopy)</li>
              <li>Previous Class Marksheet / Transfer Certificate (TC)</li>
              <li>Aadhaar Card of Student & Parents</li>
              <li>2 Recent Passport Size Photographs</li>
            </ul>
            <div className="info-box mt-2">
              <strong>Campus Admission Desk:</strong>
              <p className="muted">📍 {address}</p>
              <p className="muted">📞 {phone}</p>
              <p className="muted">🕒 Mon – Sat: 9:00 AM to 2:00 PM</p>
            </div>
            <Link to="/fees-structure" className="btn btn-outline btn-sm mt-2">
              Check Class-Wise Fees Structure →
            </Link>
          </div>

          <div className="card">
            <h3>Online Student Admission Application</h3>
            {submittedMsg && <div className="alert-success">{submittedMsg}</div>}
            {error && <div className="alert-error">{error}</div>}

            <form onSubmit={handleSubmit} className="form-stack">
              <div className="grid-2">
                <label className="field-label">
                  Student Full Name *
                  <input
                    placeholder="Enter student name"
                    value={form.fullName}
                    onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                    required
                  />
                </label>
                <label className="field-label">
                  Father's / Mother's Name *
                  <input
                    placeholder="Enter parent name"
                    value={form.parentName}
                    onChange={(e) => setForm({ ...form, parentName: e.target.value })}
                    required
                  />
                </label>
              </div>

              <div className="grid-2">
                <label className="field-label">
                  Applying For Class *
                  <select
                    value={form.className}
                    onChange={(e) => setForm({ ...form, className: e.target.value })}
                  >
                    {CLASSES.map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </label>
                <label className="field-label">
                  Parent Mobile Number *
                  <input
                    type="tel"
                    placeholder="e.g. 98260XXXXX"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    required
                  />
                </label>
              </div>

              <div className="grid-2">
                <label className="field-label">
                  Email Address (Optional)
                  <input
                    type="email"
                    placeholder="parent@example.com"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                  />
                </label>
                <label className="field-label">
                  Previous School Name (Optional)
                  <input
                    placeholder="Previous school name"
                    value={form.previousSchool}
                    onChange={(e) => setForm({ ...form, previousSchool: e.target.value })}
                  />
                </label>
              </div>

              <label className="field-label">
                Residential Address / Additional Query
                <textarea
                  rows="3"
                  placeholder="Village / Colony / City & any question..."
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                />
              </label>

              <button type="submit" className="btn btn-primary" disabled={submitting}>
                {submitting ? "Submitting Application..." : "Submit Admission Form"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
