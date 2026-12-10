import React, { useState, useEffect } from "react";
import api, { getImageUrl } from "../api";

const CLASSES = [
  "Nursery", "LKG", "UKG",
  "Class 1", "Class 2", "Class 3", "Class 4",
  "Class 5", "Class 6", "Class 7", "Class 8",
  "Class 9", "Class 10", "Class 11", "Class 12",
];

export default function TeacherDashboard({ user, onUserUpdated }) {
  const [homework, setHomework] = useState([]);
  const [msg, setMsg] = useState("");
  const [editingHwId, setEditingHwId] = useState(null);
  const [showProfileEdit, setShowProfileEdit] = useState(false);

  const [form, setForm] = useState({
    className: "Class 5",
    subject: user.subject || "",
    title: "",
    description: "",
    date: new Date().toISOString().split("T")[0],
  });

  const [profileForm, setProfileForm] = useState({
    name: user.name || "",
    mobile: user.mobile || "",
    qualification: user.qualification || "",
    experience: user.experience || "",
    password: "",
  });
  const [profilePhotoFile, setProfilePhotoFile] = useState(null);

  const loadHomework = async () => {
    try {
      const res = await api.get("/homework");
      setHomework(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    loadHomework();
  }, []);

  const showToast = (text) => {
    setMsg(text);
    setTimeout(() => setMsg(""), 3500);
  };

  const handleSubmitHomework = async (e) => {
    e.preventDefault();
    try {
      if (editingHwId) {
        await api.put(`/homework/${editingHwId}`, form);
        showToast("Homework successfully update ho gaya!");
      } else {
        await api.post("/homework", form);
        showToast("Homework publish ho gaya! Ab yeh Home Page par dikhega.");
      }
      setForm({
        className: "Class 5",
        subject: user.subject || "",
        title: "",
        description: "",
        date: new Date().toISOString().split("T")[0],
      });
      setEditingHwId(null);
      loadHomework();
    } catch (err) {
      alert(err.response?.data?.message || "Error saving homework");
    }
  };

  const startEditHomework = (hw) => {
    setEditingHwId(hw._id);
    setForm({
      className: hw.className,
      subject: hw.subject,
      title: hw.title,
      description: hw.description,
      date: hw.date,
    });
  };

  const handleDeleteHomework = async (id) => {
    if (!window.confirm("Is homework ko delete karein?")) return;
    try {
      await api.delete(`/homework/${id}`);
      showToast("Homework deleted");
      loadHomework();
    } catch (err) {
      alert(err.response?.data?.message || "Cannot delete");
    }
  };

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    try {
      const fd = new FormData();
      Object.entries(profileForm).forEach(([k, v]) => fd.append(k, v));
      if (profilePhotoFile) fd.append("photo", profilePhotoFile);

      const res = await api.put("/auth/profile", fd, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      if (onUserUpdated && res.data?.user) {
        onUserUpdated(res.data.user);
      }
      setProfilePhotoFile(null);
      setProfileForm((p) => ({ ...p, password: "" }));
      setShowProfileEdit(false);
      showToast("Teacher profile successfully update ho gayi!");
    } catch (err) {
      alert(err.response?.data?.message || "Error updating profile");
    }
  };

  const myHomeworkCount = homework.filter((h) => String(h.teacherId) === String(user.id)).length;

  return (
    <div className="dashboard container">
      {/* CARD 1: TEACHER PROFILE BANNER CARD */}
      <div className="card profile-banner flex-between mb-2">
        <div className="flex-row">
          <img src={getImageUrl(user.photo)} alt={user.name} className="avatar-lg" />
          <div>
            <span className="pill-dark">👨‍🏫 Teacher Portal</span>
            <h1 className="mt-1">{user.name}</h1>
            <span className="subject-badge">{user.subject || "Faculty"}</span>
            <p className="muted mt-1">
              🎓 Qualification: <strong>{user.qualification || "B.Ed"}</strong> • ⏳ Experience:{" "}
              <strong>{user.experience || "5 Years"}</strong>
            </p>
            <p className="muted">
              ✉️ {user.email} {user.mobile && `• 📞 ${user.mobile}`}
            </p>
          </div>
        </div>
        <button
          className="btn btn-outline btn-sm"
          onClick={() => setShowProfileEdit((prev) => !prev)}
        >
          {showProfileEdit ? "Close Profile Edit" : "Edit My Profile / Password"}
        </button>
      </div>

      {/* CARD ROW 2: TEACHER STATS CARDS */}
      <div className="grid-3 mb-2">
        <div className="card stat-mini-card">
          <span className="muted">My Subject</span>
          <h3>{user.subject || "General"}</h3>
        </div>
        <div className="card stat-mini-card">
          <span className="muted">Homework Published by Me</span>
          <h3>{myHomeworkCount}</h3>
        </div>
        <div className="card stat-mini-card">
          <span className="muted">Session Security</span>
          <h3>Tab-Close + 5 Min</h3>
        </div>
      </div>

      {msg && <div className="alert-success">{msg}</div>}

      {/* CARD 3: OPTIONAL EDIT PROFILE CARD */}
      {showProfileEdit && (
        <div className="card panel-block-card mb-2">
          <div className="panel-card-header">
            <span className="panel-step-badge">Profile Security Card</span>
            <h3>Edit My Teacher Profile & Password</h3>
          </div>
          <form onSubmit={handleUpdateProfile} className="form-stack">
            <div className="grid-2">
              <input
                placeholder="Teacher Name *"
                value={profileForm.name}
                onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
                required
              />
              <input
                placeholder="Mobile Number"
                value={profileForm.mobile}
                onChange={(e) => setProfileForm({ ...profileForm, mobile: e.target.value })}
              />
            </div>
            <div className="grid-2">
              <input
                placeholder="Qualification"
                value={profileForm.qualification}
                onChange={(e) => setProfileForm({ ...profileForm, qualification: e.target.value })}
              />
              <input
                placeholder="Experience"
                value={profileForm.experience}
                onChange={(e) => setProfileForm({ ...profileForm, experience: e.target.value })}
              />
            </div>
            <input
              type="password"
              placeholder="New Password (optional - change karne ke liye bharein)"
              value={profileForm.password}
              onChange={(e) => setProfileForm({ ...profileForm, password: e.target.value })}
            />
            <label className="file-label">
              Update Profile Photo (Cloudinary):
              <input
                type="file"
                accept="image/*"
                onChange={(e) => setProfilePhotoFile(e.target.files[0])}
              />
            </label>
            <button type="submit" className="btn btn-primary btn-sm">
              Save Profile Changes
            </button>
          </form>
        </div>
      )}

      {/* SEPARATE PANEL CARDS FOR HOMEWORK */}
      <div className="separate-panel-stack">
        {/* CARD 4: ADD / EDIT HOMEWORK FORM CARD */}
        <div className="card panel-block-card">
          <div className="panel-card-header">
            <span className="panel-step-badge">
              {editingHwId ? "Edit Homework Card" : "Add Homework Card"}
            </span>
            <h3>{editingHwId ? "Edit Class-Wise Homework" : "Publish Class-Wise Homework"}</h3>
          </div>
          <form onSubmit={handleSubmitHomework} className="form-stack">
            <div className="grid-3">
              <select
                value={form.className}
                onChange={(e) => setForm({ ...form, className: e.target.value })}
              >
                {CLASSES.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
              <input
                placeholder="Subject *"
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
                required
              />
              <input
                type="date"
                value={form.date}
                onChange={(e) => setForm({ ...form, date: e.target.value })}
                required
              />
            </div>
            <input
              placeholder="Homework Title *"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              required
            />
            <textarea
              rows="3"
              placeholder="Homework Description *"
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              required
            />
            <div className="flex-row">
              <button type="submit" className="btn btn-primary">
                {editingHwId ? "Update Homework" : "Publish Homework"}
              </button>
              {editingHwId && (
                <button
                  type="button"
                  className="btn btn-light"
                  onClick={() => {
                    setEditingHwId(null);
                    setForm({
                      className: "Class 5",
                      subject: user.subject || "",
                      title: "",
                      description: "",
                      date: new Date().toISOString().split("T")[0],
                    });
                  }}
                >
                  Cancel Edit
                </button>
              )}
            </div>
          </form>
        </div>

        {/* CARD 5: PUBLISHED HOMEWORK CARDS GRID */}
        <div className="card panel-block-card">
          <div className="panel-card-header">
            <span className="panel-step-badge">Homework Cards</span>
            <h3>Published Homework ({homework.length}) — Edit / Delete</h3>
          </div>
          {homework.length === 0 ? (
            <p className="muted">Abhi koi homework add nahi hua hai.</p>
          ) : (
            <div className="record-cards-grid">
              {homework.map((hw) => {
                const isMine = String(hw.teacherId) === String(user.id);
                return (
                  <div className="record-item-card" key={hw._id}>
                    <div className="flex-between">
                      <span className="class-badge">{hw.className}</span>
                      <span className="date-pill">📅 {hw.date}</span>
                    </div>
                    <div className="hw-subject mt-1">{hw.subject}</div>
                    <h4>{hw.title}</h4>
                    <p className="muted mt-1">{hw.description}</p>
                    {isMine && (
                      <div className="record-card-actions">
                        <button
                          className="btn btn-outline btn-sm"
                          onClick={() => startEditHomework(hw)}
                        >
                          Edit
                        </button>
                        <button
                          className="btn btn-danger btn-sm"
                          onClick={() => handleDeleteHomework(hw._id)}
                        >
                          Delete
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
