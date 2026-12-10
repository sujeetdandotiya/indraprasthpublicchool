import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";
import { SCHOOL_CONFIG } from "../config";

export default function Login({ onLogin, logoutNotice, settings }) {
  const [role, setRole] = useState("admin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const schoolName = settings?.schoolName || SCHOOL_CONFIG.NAME;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await api.post("/auth/login", { email, password, role });
      onLogin(res.data.user);
      navigate(res.data.user.role === "admin" ? "/admin" : "/teacher");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed. Credentials check karein.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div className="card login-card">
        <h2>{schoolName}</h2>
        <p className="muted text-center">Sirf Admin aur Teacher Portal Login</p>

        <div className="role-tabs">
          <button
            type="button"
            className={`role-tab ${role === "admin" ? "active" : ""}`}
            onClick={() => setRole("admin")}
          >
            Admin Login
          </button>
          <button
            type="button"
            className={`role-tab ${role === "teacher" ? "active" : ""}`}
            onClick={() => setRole("teacher")}
          >
            Teacher Login
          </button>
        </div>

        {logoutNotice && <div className="alert-warning">{logoutNotice}</div>}
        {error && <div className="alert-error">{error}</div>}

        <form onSubmit={handleSubmit} className="form-stack">
          <label className="field-label">
            Email Address
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={
                role === "admin" ? "admin@school.com" : "rahul@school.com"
              }
              required
            />
          </label>
          <label className="field-label">
            Password
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
              required
            />
          </label>
          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading
              ? "Authenticating..."
              : `Login as ${role === "admin" ? "Admin" : "Teacher"}`}
          </button>
        </form>

        <div className="security-note mt-2">
          🛡️ <strong></strong> Unable to log in? Please
          contact the administrator for assistance
        </div>
      </div>
    </div>
  );
}
