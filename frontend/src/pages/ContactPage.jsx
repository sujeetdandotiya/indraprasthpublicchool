import React, { useState } from "react";
import api from "../api";
import { SCHOOL_CONFIG } from "../config";

export default function ContactPage({ settings }) {
  const schoolName = settings?.schoolName || SCHOOL_CONFIG.NAME;
  const address = settings?.address || SCHOOL_CONFIG.ADDRESS;
  const phone = settings?.phone || SCHOOL_CONFIG.PHONE;
  const email = settings?.email || SCHOOL_CONFIG.EMAIL;

  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    email: "",
    subject: "",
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
        type: "contact",
        ...form,
      });
      setSubmittedMsg(res.data.message);
      setForm({ fullName: "", phone: "", email: "", subject: "", message: "" });
    } catch (err) {
      setError(err.response?.data?.message || "Message send karne mein error aaya.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="page-container">
      <div className="page-hero bg-navy text-white">
        <div className="container text-center narrow">
          <span className="pill">Get In Touch</span>
          <h1>Contact {schoolName}</h1>
          <p className="lead-light">
            Admission, transport, fees ya kisi bhi academic enquiry ke liye humein message bhejein.
          </p>
        </div>
      </div>

      <div className="container section">
        <div className="dash-grid">
          <div className="card">
            <h3>School Contact Information</h3>
            <div className="list-stack">
              <div className="info-box">
                <strong>📍 Campus Address</strong>
                <p className="muted">{address}</p>
              </div>
              <div className="info-box">
                <strong>📞 Phone / Helpline</strong>
                <p className="muted">{phone}</p>
              </div>
              <div className="info-box">
                <strong>✉️ Official Email</strong>
                <p className="muted">{email}</p>
              </div>
              <div className="info-box">
                <strong>🕒 Office Hours</strong>
                <p className="muted">Monday – Saturday: 8:30 AM – 3:00 PM</p>
              </div>
            </div>
          </div>

          <div className="card">
            <h3>Send Us a Message (Contact Form)</h3>
            {submittedMsg && <div className="alert-success">{submittedMsg}</div>}
            {error && <div className="alert-error">{error}</div>}

            <form onSubmit={handleSubmit} className="form-stack">
              <div className="grid-2">
                <label className="field-label">
                  Your Full Name *
                  <input
                    placeholder="Enter your name"
                    value={form.fullName}
                    onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                    required
                  />
                </label>
                <label className="field-label">
                  Mobile Number *
                  <input
                    type="tel"
                    placeholder="Enter mobile number"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    required
                  />
                </label>
              </div>

              <div className="grid-2">
                <label className="field-label">
                  Email Address
                  <input
                    type="email"
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                  />
                </label>
                <label className="field-label">
                  Subject
                  <input
                    placeholder="e.g. Admission / Bus Route / General"
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  />
                </label>
              </div>

              <label className="field-label">
                Message *
                <textarea
                  rows="4"
                  placeholder="Write your message here..."
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  required
                />
              </label>

              <button type="submit" className="btn btn-primary" disabled={submitting}>
                {submitting ? "Sending..." : "Send Contact Message"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
