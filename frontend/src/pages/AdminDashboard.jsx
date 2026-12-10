import React, { useState, useEffect } from "react";
import api, { getImageUrl } from "../api";

const CLASSES = [
  "Nursery", "LKG", "UKG",
  "Class 1", "Class 2", "Class 3", "Class 4",
  "Class 5", "Class 6", "Class 7", "Class 8",
  "Class 9", "Class 10", "Class 11", "Class 12",
];

export default function AdminDashboard({ user, settings, onSettingsUpdated }) {
  const [tab, setTab] = useState("settings");
  const [teachers, setTeachers] = useState([]);
  const [fees, setFees] = useState([]);
  const [gallery, setGallery] = useState([]);
  const [notices, setNotices] = useState([]);
  const [homework, setHomework] = useState([]);
  const [enquiries, setEnquiries] = useState([]);
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);

  // 1. Site Settings & Logo Form
  const [siteForm, setSiteForm] = useState({
    schoolName: "Indraprasth Public School",
    tagline: "",
    affiliation: "",
    address: "",
    phone: "",
    email: "",
    principalName: "",
    logoUrl: "",
  });
  const [logoFile, setLogoFile] = useState(null);

  // Hero Background Slide Form
  const [heroForm, setHeroForm] = useState({
    title: "",
    subtitle: "",
    badge: "Admissions Open 2026–27",
    imageUrl: "",
  });
  const [heroFile, setHeroFile] = useState(null);
  const [editingHeroId, setEditingHeroId] = useState(null);

  // 2. Teacher Form
  const [tForm, setTForm] = useState({
    name: "",
    email: "",
    password: "",
    mobile: "",
    subject: "",
    qualification: "",
    experience: "",
    photoUrl: "",
  });
  const [tPhotoFile, setTPhotoFile] = useState(null);
  const [editingTeacherId, setEditingTeacherId] = useState(null);

  // 3. Fee Form (Admission Fee, Monthly Fee, Annual Fee, Transport Fee)
  const [fForm, setFForm] = useState({
    className: "Class 1",
    feeTitle: "Primary Wing",
    admissionFee: "",
    monthlyFee: "",
    annualFee: "",
    transportFee: "",
    description: "",
  });
  const [editingFeeId, setEditingFeeId] = useState(null);

  // 4. Gallery Form
  const [gForm, setGForm] = useState({ title: "", category: "Campus", imageUrl: "" });
  const [gPhotoFile, setGPhotoFile] = useState(null);
  const [editingGalleryId, setEditingGalleryId] = useState(null);

  // 5. Notice Form
  const [nForm, setNForm] = useState({ title: "", message: "", isPopup: true, isActive: true });
  const [editingNoticeId, setEditingNoticeId] = useState(null);

  // 6. Homework Form
  const [hwForm, setHwForm] = useState({
    className: "Class 5",
    subject: "",
    title: "",
    description: "",
    date: new Date().toISOString().split("T")[0],
  });
  const [editingHwId, setEditingHwId] = useState(null);

  // 7. Enquiry Edit State
  const [editingEnqId, setEditingEnqId] = useState(null);
  const [enqEditForm, setEnqEditForm] = useState({ status: "New", adminNotes: "" });

  useEffect(() => {
    if (settings) {
      setSiteForm({
        schoolName: settings.schoolName || "Indraprasth Public School",
        tagline: settings.tagline || "",
        affiliation: settings.affiliation || "",
        address: settings.address || "",
        phone: settings.phone || "",
        email: settings.email || "",
        principalName: settings.principalName || "",
        logoUrl: settings.logoUrl || "",
      });
    }
  }, [settings]);

  const loadData = async () => {
    try {
      const [t, f, g, n, h, eq] = await Promise.all([
        api.get("/teachers"),
        api.get("/fees"),
        api.get("/gallery"),
        api.get("/notifications?all=true"),
        api.get("/homework"),
        api.get("/enquiries"),
      ]);
      setTeachers(t.data);
      setFees(f.data);
      setGallery(g.data);
      setNotices(n.data);
      setHomework(h.data);
      setEnquiries(eq.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const showToast = (text) => {
    setMsg(text);
    setTimeout(() => setMsg(""), 3500);
  };

  // --- 1. SETTINGS & LOGO HANDLERS ---
  const handleSaveSiteSettings = async (e) => {
    e.preventDefault();
    setBusy(true);
    try {
      const fd = new FormData();
      Object.entries(siteForm).forEach(([k, v]) => fd.append(k, v));
      if (logoFile) fd.append("logo", logoFile);
      await api.put("/settings", fd, { headers: { "Content-Type": "multipart/form-data" } });
      setLogoFile(null);
      showToast("School Details & Logo Cloudinary par update ho gaye!");
      if (onSettingsUpdated) onSettingsUpdated();
    } catch (err) {
      alert(err.response?.data?.message || "Error saving settings");
    } finally {
      setBusy(false);
    }
  };

  const handleRemoveLogo = async () => {
    if (!window.confirm("School Logo hatayein?")) return;
    setBusy(true);
    try {
      const fd = new FormData();
      fd.append("removeLogo", "true");
      await api.put("/settings", fd);
      showToast("Logo removed");
      if (onSettingsUpdated) onSettingsUpdated();
    } catch (err) {
      alert(err.response?.data?.message || "Error removing logo");
    } finally {
      setBusy(false);
    }
  };

  const handleSaveHeroSlide = async (e) => {
    e.preventDefault();
    setBusy(true);
    try {
      const fd = new FormData();
      fd.append("title", heroForm.title);
      fd.append("subtitle", heroForm.subtitle);
      fd.append("badge", heroForm.badge);
      fd.append("imageUrl", heroForm.imageUrl);
      if (heroFile) fd.append("image", heroFile);

      if (editingHeroId) {
        await api.put(`/settings/hero/${editingHeroId}`, fd, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        showToast("Hero Background Slide update ho gaya!");
      } else {
        await api.post("/settings/hero", fd, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        showToast("Naya Home Page Background Cloudinary par upload ho gaya!");
      }

      setHeroForm({ title: "", subtitle: "", badge: "Admissions Open 2026–27", imageUrl: "" });
      setHeroFile(null);
      setEditingHeroId(null);
      if (onSettingsUpdated) onSettingsUpdated();
    } catch (err) {
      alert(err.response?.data?.message || "Error saving hero background");
    } finally {
      setBusy(false);
    }
  };

  const startEditHero = (slide) => {
    setEditingHeroId(slide._id);
    setHeroForm({
      title: slide.title || "",
      subtitle: slide.subtitle || "",
      badge: slide.badge || "",
      imageUrl: slide.imageUrl || "",
    });
    setHeroFile(null);
  };

  const handleDeleteHeroSlide = async (slideId) => {
    if (!window.confirm("Is background image ko delete karein?")) return;
    await api.delete(`/settings/hero/${slideId}`);
    showToast("Hero slide deleted");
    if (onSettingsUpdated) onSettingsUpdated();
  };

  // --- 2. TEACHER HANDLERS ---
  const handleSaveTeacher = async (e) => {
    e.preventDefault();
    setBusy(true);
    try {
      const fd = new FormData();
      Object.entries(tForm).forEach(([k, v]) => fd.append(k, v));
      if (tPhotoFile) fd.append("photo", tPhotoFile);

      if (editingTeacherId) {
        await api.put(`/teachers/${editingTeacherId}`, fd, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        showToast("Teacher profile successfully update ho gayi!");
      } else {
        await api.post("/teachers", fd, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        showToast("Teacher Cloudinary photo ke sath add ho gaya!");
      }

      setTForm({
        name: "", email: "", password: "", mobile: "", subject: "", qualification: "", experience: "", photoUrl: "",
      });
      setTPhotoFile(null);
      setEditingTeacherId(null);
      loadData();
    } catch (err) {
      alert(err.response?.data?.message || "Error saving teacher");
    } finally {
      setBusy(false);
    }
  };

  const startEditTeacher = (t) => {
    setEditingTeacherId(t._id);
    setTForm({
      name: t.name || "",
      email: t.email || "",
      password: "",
      mobile: t.mobile || "",
      subject: t.subject || "",
      qualification: t.qualification || "",
      experience: t.experience || "",
      photoUrl: t.photo || "",
    });
    setTPhotoFile(null);
  };

  const handleDeleteTeacher = async (id) => {
    if (!window.confirm("Is teacher ko delete karein?")) return;
    await api.delete(`/teachers/${id}`);
    showToast("Teacher deleted");
    loadData();
  };

  // --- 3. FEES HANDLERS (Admission Fee, Monthly Fee, Annual Fee, Transport Fee) ---
  const handleSaveFee = async (e) => {
    e.preventDefault();
    setBusy(true);
    try {
      if (editingFeeId) {
        await api.put(`/fees/${editingFeeId}`, fForm);
        showToast("Class fee card update ho gaya!");
      } else {
        await api.post("/fees", fForm);
        showToast("Naya class fee card add ho gaya!");
      }
      setFForm({
        className: "Class 1",
        feeTitle: "Primary Wing",
        admissionFee: "",
        monthlyFee: "",
        annualFee: "",
        transportFee: "",
        description: "",
      });
      setEditingFeeId(null);
      loadData();
    } catch (err) {
      alert(err.response?.data?.message || "Error saving fee");
    } finally {
      setBusy(false);
    }
  };

  const startEditFee = (f) => {
    setEditingFeeId(f._id);
    setFForm({
      className: f.className,
      feeTitle: f.feeTitle || "",
      admissionFee: f.admissionFee ?? "",
      monthlyFee: f.monthlyFee ?? "",
      annualFee: f.annualFee ?? "",
      transportFee: f.transportFee ?? "",
      description: f.description || "",
    });
  };

  const handleDeleteFee = async (id) => {
    if (!window.confirm("Is fee card ko delete karein?")) return;
    await api.delete(`/fees/${id}`);
    showToast("Fee card deleted");
    loadData();
  };

  // --- 4. GALLERY HANDLERS ---
  const handleSaveGallery = async (e) => {
    e.preventDefault();
    setBusy(true);
    try {
      const fd = new FormData();
      fd.append("title", gForm.title);
      fd.append("category", gForm.category);
      fd.append("imageUrl", gForm.imageUrl);
      if (gPhotoFile) fd.append("image", gPhotoFile);

      if (editingGalleryId) {
        await api.put(`/gallery/${editingGalleryId}`, fd, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        showToast("Gallery card update ho gaya!");
      } else {
        await api.post("/gallery", fd, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        showToast("Image Cloudinary par upload ho gayi!");
      }

      setGForm({ title: "", category: "Campus", imageUrl: "" });
      setGPhotoFile(null);
      setEditingGalleryId(null);
      loadData();
    } catch (err) {
      alert(err.response?.data?.message || "Error uploading gallery image");
    } finally {
      setBusy(false);
    }
  };

  const startEditGallery = (g) => {
    setEditingGalleryId(g._id);
    setGForm({ title: g.title, category: g.category || "Campus", imageUrl: g.imageUrl || "" });
    setGPhotoFile(null);
  };

  const handleDeleteGallery = async (id) => {
    if (!window.confirm("Is image ko delete karein?")) return;
    await api.delete(`/gallery/${id}`);
    showToast("Gallery image deleted");
    loadData();
  };

  // --- 5. NOTICES HANDLERS ---
  const handleSaveNotice = async (e) => {
    e.preventDefault();
    setBusy(true);
    try {
      if (editingNoticeId) {
        await api.put(`/notifications/${editingNoticeId}`, nForm);
        showToast("Notice update ho gaya!");
      } else {
        await api.post("/notifications", nForm);
        showToast("Notification publish ho gaya!");
      }
      setNForm({ title: "", message: "", isPopup: true, isActive: true });
      setEditingNoticeId(null);
      loadData();
    } catch (err) {
      alert(err.response?.data?.message || "Error saving notice");
    } finally {
      setBusy(false);
    }
  };

  const startEditNotice = (n) => {
    setEditingNoticeId(n._id);
    setNForm({
      title: n.title,
      message: n.message,
      isPopup: n.isPopup,
      isActive: n.isActive,
    });
  };

  const handleDeleteNotice = async (id) => {
    if (!window.confirm("Is notice ko delete karein?")) return;
    await api.delete(`/notifications/${id}`);
    showToast("Notice deleted");
    loadData();
  };

  // --- 6. HOMEWORK HANDLERS ---
  const handleSaveHomework = async (e) => {
    e.preventDefault();
    setBusy(true);
    try {
      if (editingHwId) {
        await api.put(`/homework/${editingHwId}`, hwForm);
        showToast("Homework update ho gaya!");
      } else {
        await api.post("/homework", hwForm);
        showToast("Homework add ho gaya!");
      }
      setHwForm({
        className: "Class 5",
        subject: "",
        title: "",
        description: "",
        date: new Date().toISOString().split("T")[0],
      });
      setEditingHwId(null);
      loadData();
    } catch (err) {
      alert(err.response?.data?.message || "Error saving homework");
    } finally {
      setBusy(false);
    }
  };

  const startEditHomework = (hw) => {
    setEditingHwId(hw._id);
    setHwForm({
      className: hw.className,
      subject: hw.subject,
      title: hw.title,
      description: hw.description,
      date: hw.date,
    });
  };

  const handleDeleteHomework = async (id) => {
    if (!window.confirm("Is homework ko delete karein?")) return;
    await api.delete(`/homework/${id}`);
    showToast("Homework deleted");
    loadData();
  };

  // --- 7. ENQUIRIES HANDLERS ---
  const startEditEnquiry = (eq) => {
    setEditingEnqId(eq._id);
    setEnqEditForm({ status: eq.status || "New", adminNotes: eq.adminNotes || "" });
  };

  const handleUpdateEnquiry = async (e) => {
    e.preventDefault();
    await api.put(`/enquiries/${editingEnqId}`, enqEditForm);
    setEditingEnqId(null);
    showToast("Application / Enquiry status updated!");
    loadData();
  };

  const handleDeleteEnquiry = async (id) => {
    if (!window.confirm("Is record ko delete karein?")) return;
    await api.delete(`/enquiries/${id}`);
    showToast("Enquiry deleted");
    loadData();
  };

  const PANEL_CARDS = [
    {
      id: "settings",
      icon: "🏫",
      title: "School Branding & BG",
      count: (settings?.heroSlides || []).length,
      sub: "Logo, Name, Address & Hero BG",
    },
    {
      id: "teachers",
      icon: "👨‍🏫",
      title: "Teachers Panel",
      count: teachers.length,
      sub: "Add, Edit & Delete Faculty",
    },
    {
      id: "fees",
      icon: "💰",
      title: "Fees Cards Panel",
      count: fees.length,
      sub: "Admission, Monthly, Annual, Bus",
    },
    {
      id: "gallery",
      icon: "🖼️",
      title: "Photo Gallery Panel",
      count: gallery.length,
      sub: "Cloudinary Campus Photos",
    },
    {
      id: "notices",
      icon: "📢",
      title: "Notices & Popups",
      count: notices.length,
      sub: "Circulars & Live Popups",
    },
    {
      id: "homework",
      icon: "📚",
      title: "Homework Panel",
      count: homework.length,
      sub: "Date & Class-Wise Homework",
    },
    {
      id: "enquiries",
      icon: "📝",
      title: "Admissions & Contacts",
      count: enquiries.length,
      sub: "Submitted Forms & Enquiries",
    },
  ];

  return (
    <div className="dashboard container">
      {/* TOP ADMIN PROFILE & SECURITY BANNER CARD */}
      <div className="card dash-welcome-card mb-2 flex-between">
        <div>
          <span className="pill-dark">🛡️ Admin Control Center • Card-Wise Workspace</span>
          <h1 className="mt-1">{siteForm.schoolName}</h1>
          <p className="muted">
            Logged in as <strong>{user.name}</strong> • Har panel alag card mein organized hai
          </p>
        </div>
        <div className="dash-security-pill">
          <strong>Auto-Logout Active</strong>
          <span>Tab cut ya 5-min idle par logout</span>
        </div>
      </div>

      {msg && <div className="alert-success">{msg}</div>}

      {/* SEPARATE PANEL SELECTOR CARDS GRID */}
      <div className="panel-selector-grid mb-2">
        {PANEL_CARDS.map((p) => (
          <button
            key={p.id}
            type="button"
            className={`panel-selector-card ${tab === p.id ? "active" : ""}`}
            onClick={() => setTab(p.id)}
          >
            <div className="psc-top">
              <span className="psc-icon">{p.icon}</span>
              <span className="psc-count">{p.count}</span>
            </div>
            <div className="psc-title">{p.title}</div>
            <div className="psc-sub">{p.sub}</div>
          </button>
        ))}
      </div>

      {/* PANEL 1: SCHOOL SETTINGS, LOGO & HERO BACKGROUND (SEPARATE CARDS) */}
      {tab === "settings" && (
        <div className="separate-panel-stack">
          <div className="grid-2">
            {/* Card 1A: School Identity & Logo */}
            <div className="card panel-block-card">
              <div className="panel-card-header">
                <span className="panel-step-badge">Card 1 • Identity & Logo</span>
                <h3>School Name, Address & Logo</h3>
              </div>
              <form onSubmit={handleSaveSiteSettings} className="form-stack">
                <label className="field-label">
                  School Name *
                  <input
                    value={siteForm.schoolName}
                    onChange={(e) => setSiteForm({ ...siteForm, schoolName: e.target.value })}
                    required
                  />
                </label>
                <label className="field-label">
                  School Address *
                  <input
                    value={siteForm.address}
                    onChange={(e) => setSiteForm({ ...siteForm, address: e.target.value })}
                    required
                  />
                </label>
                <div className="grid-2">
                  <label className="field-label">
                    Header Mobile No. *
                    <input
                      value={siteForm.phone}
                      onChange={(e) => setSiteForm({ ...siteForm, phone: e.target.value })}
                    />
                  </label>
                  <label className="field-label">
                    Header Email ID *
                    <input
                      value={siteForm.email}
                      onChange={(e) => setSiteForm({ ...siteForm, email: e.target.value })}
                    />
                  </label>
                </div>
                <label className="field-label">
                  Affiliation Line
                  <input
                    value={siteForm.affiliation}
                    onChange={(e) => setSiteForm({ ...siteForm, affiliation: e.target.value })}
                  />
                </label>
                <label className="field-label">
                  Tagline
                  <input
                    value={siteForm.tagline}
                    onChange={(e) => setSiteForm({ ...siteForm, tagline: e.target.value })}
                  />
                </label>
                <label className="field-label">
                  Principal Name
                  <input
                    value={siteForm.principalName}
                    onChange={(e) => setSiteForm({ ...siteForm, principalName: e.target.value })}
                  />
                </label>

                {siteForm.logoUrl && (
                  <div className="flex-between info-box">
                    <div className="flex-row">
                      <img src={getImageUrl(siteForm.logoUrl)} alt="Logo" className="avatar-sm" />
                      <span>Active School Logo</span>
                    </div>
                    <button type="button" className="btn btn-danger btn-sm" onClick={handleRemoveLogo}>
                      Delete Logo
                    </button>
                  </div>
                )}

                <label className="file-label">
                  Upload School Logo (Cloudinary):
                  <input type="file" accept="image/*" onChange={(e) => setLogoFile(e.target.files[0])} />
                </label>
                <input
                  placeholder="Ya Direct Logo URL paste karein"
                  value={siteForm.logoUrl}
                  onChange={(e) => setSiteForm({ ...siteForm, logoUrl: e.target.value })}
                />

                <button type="submit" className="btn btn-primary" disabled={busy}>
                  {busy ? "Saving..." : "Save School Info & Logo"}
                </button>
              </form>
            </div>

            {/* Card 1B: Upload Home Page Background */}
            <div className="card panel-block-card">
              <div className="panel-card-header">
                <span className="panel-step-badge">Card 2 • Home Background</span>
                <h3>
                  {editingHeroId
                    ? "Edit Home Page Background Image"
                    : "Upload Home Page Background Image"}
                </h3>
              </div>
              <form onSubmit={handleSaveHeroSlide} className="form-stack">
                <input
                  placeholder="Banner Heading (e.g. Welcome to Indraprasth Public School) *"
                  value={heroForm.title}
                  onChange={(e) => setHeroForm({ ...heroForm, title: e.target.value })}
                  required
                />
                <input
                  placeholder="Sub-heading / Description"
                  value={heroForm.subtitle}
                  onChange={(e) => setHeroForm({ ...heroForm, subtitle: e.target.value })}
                />
                <input
                  placeholder="Top Badge Text (e.g. Admissions Open 2026–27)"
                  value={heroForm.badge}
                  onChange={(e) => setHeroForm({ ...heroForm, badge: e.target.value })}
                />
                <label className="file-label">
                  Upload Background Photo (Cloudinary):
                  <input type="file" accept="image/*" onChange={(e) => setHeroFile(e.target.files[0])} />
                </label>
                <input
                  placeholder="Ya Background Image URL paste karein"
                  value={heroForm.imageUrl}
                  onChange={(e) => setHeroForm({ ...heroForm, imageUrl: e.target.value })}
                />
                <div className="flex-row">
                  <button type="submit" className="btn btn-primary" disabled={busy}>
                    {busy ? "Uploading..." : editingHeroId ? "Update Background" : "Upload Background"}
                  </button>
                  {editingHeroId && (
                    <button
                      type="button"
                      className="btn btn-light"
                      onClick={() => {
                        setEditingHeroId(null);
                        setHeroForm({
                          title: "",
                          subtitle: "",
                          badge: "Admissions Open 2026–27",
                          imageUrl: "",
                        });
                      }}
                    >
                      Cancel Edit
                    </button>
                  )}
                </div>
              </form>
            </div>
          </div>

          {/* Card 1C: Active Hero Slides Cards Grid */}
          <div className="card panel-block-card">
            <div className="panel-card-header">
              <span className="panel-step-badge">Card 3 • Active Hero Slides</span>
              <h3>Uploaded Home Page Background Cards ({(settings?.heroSlides || []).length})</h3>
            </div>
            <div className="record-cards-grid">
              {(settings?.heroSlides || []).map((slide) => (
                <div className="record-item-card" key={slide._id}>
                  <img
                    src={getImageUrl(slide.imageUrl)}
                    alt={slide.title}
                    className="record-cover-img"
                  />
                  <span className="pill-dark mt-1">{slide.badge}</span>
                  <h4 className="mt-1">{slide.title}</h4>
                  <p className="muted">{slide.subtitle}</p>
                  <div className="record-card-actions">
                    <button className="btn btn-outline btn-sm" onClick={() => startEditHero(slide)}>
                      Edit
                    </button>
                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => handleDeleteHeroSlide(slide._id)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* PANEL 2: TEACHERS (SEPARATE FORM CARD + SEPARATE TEACHER PROFILE CARDS) */}
      {tab === "teachers" && (
        <div className="separate-panel-stack">
          <div className="card panel-block-card">
            <div className="panel-card-header">
              <span className="panel-step-badge">
                {editingTeacherId ? "Edit Teacher Card" : "Add Teacher Card"}
              </span>
              <h3>{editingTeacherId ? "Edit Teacher Profile" : "Add New Teacher (Cloudinary Upload)"}</h3>
            </div>
            <form onSubmit={handleSaveTeacher} className="form-stack">
              <div className="grid-3">
                <input
                  placeholder="Teacher Name *"
                  value={tForm.name}
                  onChange={(e) => setTForm({ ...tForm, name: e.target.value })}
                  required
                />
                <input
                  type="email"
                  placeholder="Login Email ID *"
                  value={tForm.email}
                  onChange={(e) => setTForm({ ...tForm, email: e.target.value })}
                  required
                />
                <input
                  type="password"
                  placeholder={editingTeacherId ? "New Password (optional)" : "Login Password *"}
                  value={tForm.password}
                  onChange={(e) => setTForm({ ...tForm, password: e.target.value })}
                  required={!editingTeacherId}
                />
              </div>

              <div className="grid-4">
                <input
                  placeholder="Subject Name *"
                  value={tForm.subject}
                  onChange={(e) => setTForm({ ...tForm, subject: e.target.value })}
                  required
                />
                <input
                  placeholder="Qualification (e.g. M.Sc, B.Ed) *"
                  value={tForm.qualification}
                  onChange={(e) => setTForm({ ...tForm, qualification: e.target.value })}
                  required
                />
                <input
                  placeholder="Experience (e.g. 6 Years) *"
                  value={tForm.experience}
                  onChange={(e) => setTForm({ ...tForm, experience: e.target.value })}
                  required
                />
                <input
                  placeholder="Mobile Number (Private)"
                  value={tForm.mobile}
                  onChange={(e) => setTForm({ ...tForm, mobile: e.target.value })}
                />
              </div>

              <div className="grid-2">
                <label className="file-label">
                  Upload Teacher Photo (Cloudinary):
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => setTPhotoFile(e.target.files[0])}
                  />
                </label>
                <label className="field-label">
                  Ya Photo URL paste karein:
                  <input
                    placeholder="https://..."
                    value={tForm.photoUrl}
                    onChange={(e) => setTForm({ ...tForm, photoUrl: e.target.value })}
                  />
                </label>
              </div>

              <div className="flex-row">
                <button type="submit" className="btn btn-primary" disabled={busy}>
                  {busy ? "Saving..." : editingTeacherId ? "Update Teacher Card" : "Add Teacher"}
                </button>
                {editingTeacherId && (
                  <button
                    type="button"
                    className="btn btn-light"
                    onClick={() => {
                      setEditingTeacherId(null);
                      setTForm({
                        name: "", email: "", password: "", mobile: "", subject: "", qualification: "", experience: "", photoUrl: "",
                      });
                    }}
                  >
                    Cancel Edit
                  </button>
                )}
              </div>
            </form>
          </div>

          <div className="card panel-block-card">
            <div className="panel-card-header">
              <span className="panel-step-badge">Faculty Directory Cards</span>
              <h3>All Teachers ({teachers.length}) — Edit / Delete</h3>
            </div>
            <div className="record-cards-grid">
              {teachers.map((t) => (
                <div className="record-item-card text-center" key={t._id}>
                  <img
                    src={getImageUrl(t.photo)}
                    alt={t.name}
                    className="avatar-lg mx-auto"
                  />
                  <h4 className="mt-1">{t.name}</h4>
                  <span className="subject-badge">{t.subject}</span>
                  <div className="info-box mt-1 text-left">
                    <div className="muted">🎓 <strong>Qualification:</strong> {t.qualification || "-"}</div>
                    <div className="muted">⏳ <strong>Experience:</strong> {t.experience || "-"}</div>
                    <div className="muted">✉️ <strong>Login:</strong> {t.email}</div>
                    {t.mobile && <div className="muted">📞 <strong>Mobile:</strong> {t.mobile}</div>}
                  </div>
                  <div className="record-card-actions">
                    <button className="btn btn-outline btn-sm" onClick={() => startEditTeacher(t)}>
                      Edit
                    </button>
                    <button className="btn btn-danger btn-sm" onClick={() => handleDeleteTeacher(t._id)}>
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* PANEL 3: CLASS-WISE FEES CARDS (ONLY CARDS: ADMISSION, MONTHLY, ANNUAL, TRANSPORT) */}
      {tab === "fees" && (
        <div className="separate-panel-stack">
          <div className="card panel-block-card">
            <div className="panel-card-header">
              <span className="panel-step-badge">
                {editingFeeId ? "Edit Fee Card" : "Add Fee Card"}
              </span>
              <h3>
                {editingFeeId
                  ? "Edit Class Fee Card"
                  : "Add Class Fee Card (Admission, Monthly, Annual & Transport Fee)"}
              </h3>
            </div>
            <form onSubmit={handleSaveFee} className="form-stack">
              <div className="grid-2">
                <label className="field-label">
                  Select Class *
                  <select
                    value={fForm.className}
                    onChange={(e) => setFForm({ ...fForm, className: e.target.value })}
                  >
                    {CLASSES.map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </label>
                <label className="field-label">
                  Wing / Category Name *
                  <input
                    placeholder="e.g. Primary Wing"
                    value={fForm.feeTitle}
                    onChange={(e) => setFForm({ ...fForm, feeTitle: e.target.value })}
                    required
                  />
                </label>
              </div>

              <div className="grid-4">
                <label className="field-label">
                  🎟️ Admission Fee (₹) *
                  <input
                    type="number"
                    placeholder="e.g. 2000"
                    value={fForm.admissionFee}
                    onChange={(e) => setFForm({ ...fForm, admissionFee: e.target.value })}
                    required
                  />
                </label>
                <label className="field-label">
                  📅 Monthly Fee (₹) *
                  <input
                    type="number"
                    placeholder="e.g. 1500"
                    value={fForm.monthlyFee}
                    onChange={(e) => setFForm({ ...fForm, monthlyFee: e.target.value })}
                    required
                  />
                </label>
                <label className="field-label">
                  🏛️ Annual Fee (₹) *
                  <input
                    type="number"
                    placeholder="e.g. 1800"
                    value={fForm.annualFee}
                    onChange={(e) => setFForm({ ...fForm, annualFee: e.target.value })}
                    required
                  />
                </label>
                <label className="field-label">
                  🚌 Transport Fee (₹) *
                  <input
                    type="number"
                    placeholder="e.g. 700"
                    value={fForm.transportFee}
                    onChange={(e) => setFForm({ ...fForm, transportFee: e.target.value })}
                    required
                  />
                </label>
              </div>

              <input
                placeholder="Additional Note (e.g. Smart class, computer & library included)"
                value={fForm.description}
                onChange={(e) => setFForm({ ...fForm, description: e.target.value })}
              />

              <div className="flex-row">
                <button type="submit" className="btn btn-primary" disabled={busy}>
                  {editingFeeId ? "Update Fee Card" : "Save Fee Card"}
                </button>
                {editingFeeId && (
                  <button
                    type="button"
                    className="btn btn-light"
                    onClick={() => {
                      setEditingFeeId(null);
                      setFForm({
                        className: "Class 1",
                        feeTitle: "Primary Wing",
                        admissionFee: "",
                        monthlyFee: "",
                        annualFee: "",
                        transportFee: "",
                        description: "",
                      });
                    }}
                  >
                    Cancel Edit
                  </button>
                )}
              </div>
            </form>
          </div>

          <div className="card panel-block-card">
            <div className="panel-card-header">
              <span className="panel-step-badge">Class-Wise Fee Cards</span>
              <h3>All Class Fee Cards ({fees.length}) — Edit / Delete</h3>
            </div>
            <div className="record-cards-grid">
              {fees.map((f) => (
                <div className="record-item-card" key={f._id}>
                  <div className="flex-between">
                    <span className="class-badge">{f.className}</span>
                    <span className="freq-badge">{f.feeTitle}</span>
                  </div>

                  <div className="fee-4grid mt-1">
                    <div className="fee-box-item">
                      <span className="fb-label">Admission Fee</span>
                      <strong>₹{Number(f.admissionFee || 0).toLocaleString("en-IN")}</strong>
                    </div>
                    <div className="fee-box-item highlight">
                      <span className="fb-label">Monthly Fee</span>
                      <strong>₹{Number(f.monthlyFee || 0).toLocaleString("en-IN")}</strong>
                    </div>
                    <div className="fee-box-item">
                      <span className="fb-label">Annual Fee</span>
                      <strong>₹{Number(f.annualFee || 0).toLocaleString("en-IN")}</strong>
                    </div>
                    <div className="fee-box-item">
                      <span className="fb-label">Transport Fee</span>
                      <strong>₹{Number(f.transportFee || 0).toLocaleString("en-IN")}</strong>
                    </div>
                  </div>

                  {f.description && <p className="muted mt-1">{f.description}</p>}

                  <div className="record-card-actions">
                    <button className="btn btn-outline btn-sm" onClick={() => startEditFee(f)}>
                      Edit
                    </button>
                    <button className="btn btn-danger btn-sm" onClick={() => handleDeleteFee(f._id)}>
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* PANEL 4: PHOTO GALLERY (SEPARATE UPLOAD CARD + SEPARATE GALLERY CARDS) */}
      {tab === "gallery" && (
        <div className="separate-panel-stack">
          <div className="card panel-block-card">
            <div className="panel-card-header">
              <span className="panel-step-badge">
                {editingGalleryId ? "Edit Gallery Card" : "Upload Gallery Card"}
              </span>
              <h3>{editingGalleryId ? "Edit Gallery Photo" : "Upload Gallery Image (Cloudinary)"}</h3>
            </div>
            <form onSubmit={handleSaveGallery} className="form-stack">
              <div className="grid-2">
                <input
                  placeholder="Image Title *"
                  value={gForm.title}
                  onChange={(e) => setGForm({ ...gForm, title: e.target.value })}
                  required
                />
                <input
                  placeholder="Category (Campus / Sports / Labs / Events)"
                  value={gForm.category}
                  onChange={(e) => setGForm({ ...gForm, category: e.target.value })}
                />
              </div>
              <div className="grid-2">
                <label className="file-label">
                  Select Photo File (Cloudinary):
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => setGPhotoFile(e.target.files[0])}
                  />
                </label>
                <label className="field-label">
                  Ya Image URL paste karein:
                  <input
                    placeholder="https://..."
                    value={gForm.imageUrl}
                    onChange={(e) => setGForm({ ...gForm, imageUrl: e.target.value })}
                  />
                </label>
              </div>
              <div className="flex-row">
                <button type="submit" className="btn btn-primary" disabled={busy}>
                  {busy ? "Uploading..." : editingGalleryId ? "Update Photo" : "Upload to Cloudinary"}
                </button>
                {editingGalleryId && (
                  <button
                    type="button"
                    className="btn btn-light"
                    onClick={() => {
                      setEditingGalleryId(null);
                      setGForm({ title: "", category: "Campus", imageUrl: "" });
                    }}
                  >
                    Cancel Edit
                  </button>
                )}
              </div>
            </form>
          </div>

          <div className="card panel-block-card">
            <div className="panel-card-header">
              <span className="panel-step-badge">Gallery Photo Cards</span>
              <h3>Uploaded Photos ({gallery.length}) — Edit / Delete</h3>
            </div>
            <div className="record-cards-grid">
              {gallery.map((g) => (
                <div className="record-item-card" key={g._id}>
                  <img
                    src={getImageUrl(g.imageUrl)}
                    alt={g.title}
                    className="record-cover-img"
                  />
                  <div className="flex-between mt-1">
                    <strong>{g.title}</strong>
                    <span className="subject-badge">{g.category}</span>
                  </div>
                  <div className="record-card-actions">
                    <button className="btn btn-outline btn-sm" onClick={() => startEditGallery(g)}>
                      Edit
                    </button>
                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => handleDeleteGallery(g._id)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* PANEL 5: NOTICES & POPUPS (SEPARATE FORM CARD + SEPARATE NOTICE CARDS) */}
      {tab === "notices" && (
        <div className="separate-panel-stack">
          <div className="card panel-block-card">
            <div className="panel-card-header">
              <span className="panel-step-badge">
                {editingNoticeId ? "Edit Notice Card" : "Publish Notice Card"}
              </span>
              <h3>{editingNoticeId ? "Edit Notice / Popup" : "Publish Notice / Homepage Popup"}</h3>
            </div>
            <form onSubmit={handleSaveNotice} className="form-stack">
              <input
                placeholder="Notice Title *"
                value={nForm.title}
                onChange={(e) => setNForm({ ...nForm, title: e.target.value })}
                required
              />
              <textarea
                rows="3"
                placeholder="Notice Message *"
                value={nForm.message}
                onChange={(e) => setNForm({ ...nForm, message: e.target.value })}
                required
              />
              <div className="flex-wrap-gap">
                <label className="checkbox-row">
                  <input
                    type="checkbox"
                    checked={nForm.isPopup}
                    onChange={(e) => setNForm({ ...nForm, isPopup: e.target.checked })}
                  />
                  Homepage Popup ke roop mein dikhayein
                </label>
                <label className="checkbox-row">
                  <input
                    type="checkbox"
                    checked={nForm.isActive}
                    onChange={(e) => setNForm({ ...nForm, isActive: e.target.checked })}
                  />
                  Active (Website par visible rakhein)
                </label>
              </div>
              <div className="flex-row">
                <button type="submit" className="btn btn-primary" disabled={busy}>
                  {editingNoticeId ? "Update Notice" : "Publish Notice"}
                </button>
                {editingNoticeId && (
                  <button
                    type="button"
                    className="btn btn-light"
                    onClick={() => {
                      setEditingNoticeId(null);
                      setNForm({ title: "", message: "", isPopup: true, isActive: true });
                    }}
                  >
                    Cancel Edit
                  </button>
                )}
              </div>
            </form>
          </div>

          <div className="card panel-block-card">
            <div className="panel-card-header">
              <span className="panel-step-badge">Notice Board Cards</span>
              <h3>All Notices ({notices.length}) — Edit / Delete</h3>
            </div>
            <div className="record-cards-grid">
              {notices.map((n) => (
                <div className="record-item-card" key={n._id}>
                  <div className="flex-between">
                    <span className="popup-badge">{n.isPopup ? "Popup + Notice" : "Notice"}</span>
                    <span className="muted">{n.isActive ? "Active" : "Hidden"}</span>
                  </div>
                  <h4 className="mt-1">{n.title}</h4>
                  <p className="muted mt-1">{n.message}</p>
                  <div className="record-card-actions">
                    <button className="btn btn-outline btn-sm" onClick={() => startEditNotice(n)}>
                      Edit
                    </button>
                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => handleDeleteNotice(n._id)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* PANEL 6: HOMEWORK (SEPARATE FORM CARD + SEPARATE HOMEWORK CARDS) */}
      {tab === "homework" && (
        <div className="separate-panel-stack">
          <div className="card panel-block-card">
            <div className="panel-card-header">
              <span className="panel-step-badge">
                {editingHwId ? "Edit Homework Card" : "Add Homework Card"}
              </span>
              <h3>{editingHwId ? "Edit Homework" : "Add Class-Wise Homework"}</h3>
            </div>
            <form onSubmit={handleSaveHomework} className="form-stack">
              <div className="grid-3">
                <select
                  value={hwForm.className}
                  onChange={(e) => setHwForm({ ...hwForm, className: e.target.value })}
                >
                  {CLASSES.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
                <input
                  placeholder="Subject *"
                  value={hwForm.subject}
                  onChange={(e) => setHwForm({ ...hwForm, subject: e.target.value })}
                  required
                />
                <input
                  type="date"
                  value={hwForm.date}
                  onChange={(e) => setHwForm({ ...hwForm, date: e.target.value })}
                  required
                />
              </div>
              <input
                placeholder="Homework Title *"
                value={hwForm.title}
                onChange={(e) => setHwForm({ ...hwForm, title: e.target.value })}
                required
              />
              <textarea
                rows="3"
                placeholder="Homework Description *"
                value={hwForm.description}
                onChange={(e) => setHwForm({ ...hwForm, description: e.target.value })}
                required
              />
              <div className="flex-row">
                <button type="submit" className="btn btn-primary" disabled={busy}>
                  {editingHwId ? "Update Homework" : "Publish Homework"}
                </button>
                {editingHwId && (
                  <button
                    type="button"
                    className="btn btn-light"
                    onClick={() => {
                      setEditingHwId(null);
                      setHwForm({
                        className: "Class 5",
                        subject: "",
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

          <div className="card panel-block-card">
            <div className="panel-card-header">
              <span className="panel-step-badge">Published Homework Cards</span>
              <h3>All Homework ({homework.length}) — Edit / Delete</h3>
            </div>
            <div className="record-cards-grid">
              {homework.map((hw) => (
                <div className="record-item-card" key={hw._id}>
                  <div className="flex-between">
                    <span className="class-badge">{hw.className}</span>
                    <span className="date-pill">📅 {hw.date}</span>
                  </div>
                  <div className="hw-subject mt-1">{hw.subject}</div>
                  <h4>{hw.title}</h4>
                  <p className="muted mt-1">{hw.description}</p>
                  <div className="muted mt-1">By: <strong>{hw.teacherName || "Admin"}</strong></div>
                  <div className="record-card-actions">
                    <button className="btn btn-outline btn-sm" onClick={() => startEditHomework(hw)}>
                      Edit
                    </button>
                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => handleDeleteHomework(hw._id)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* PANEL 7: ADMISSIONS & CONTACTS (CARD-BASED LIST WITH EDIT & DELETE) */}
      {tab === "enquiries" && (
        <div className="separate-panel-stack">
          {editingEnqId && (
            <div className="card panel-block-card">
              <div className="panel-card-header">
                <span className="panel-step-badge">Update Enquiry Status</span>
                <h3>Edit Application / Message Status</h3>
              </div>
              <form onSubmit={handleUpdateEnquiry} className="form-stack">
                <div className="grid-2">
                  <select
                    value={enqEditForm.status}
                    onChange={(e) => setEnqEditForm({ ...enqEditForm, status: e.target.value })}
                  >
                    <option value="New">New</option>
                    <option value="Contacted">Contacted</option>
                    <option value="Approved">Approved</option>
                    <option value="Closed">Closed</option>
                  </select>
                  <input
                    placeholder="Admin Remarks / Notes"
                    value={enqEditForm.adminNotes}
                    onChange={(e) => setEnqEditForm({ ...enqEditForm, adminNotes: e.target.value })}
                  />
                </div>
                <div className="flex-row">
                  <button type="submit" className="btn btn-primary btn-sm">Save Status</button>
                  <button
                    type="button"
                    className="btn btn-light btn-sm"
                    onClick={() => setEditingEnqId(null)}
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          )}

          <div className="card panel-block-card">
            <div className="panel-card-header">
              <span className="panel-step-badge">Submitted Applications & Contact Cards</span>
              <h3>Admissions & Contact Enquiries ({enquiries.length})</h3>
            </div>
            {enquiries.length === 0 ? (
              <p className="muted">Abhi koi admission form ya contact message submit nahi hua hai.</p>
            ) : (
              <div className="record-cards-grid">
                {enquiries.map((eq) => (
                  <div className="record-item-card" key={eq._id}>
                    <div className="flex-between">
                      <span
                        className={`class-badge ${
                          eq.type === "admission" ? "" : "badge-secondary"
                        }`}
                      >
                        {eq.type === "admission" ? "Admission Form" : "Contact Form"}
                      </span>
                      <span
                        className={`status-pill ${eq.status === "Approved" ? "paid" : "pending"}`}
                      >
                        {eq.status}
                      </span>
                    </div>

                    <h4 className="mt-1">{eq.fullName}</h4>
                    {eq.parentName && (
                      <div className="muted">Parent: <strong>{eq.parentName}</strong></div>
                    )}
                    <div className="muted">
                      {eq.className ? `Class: ${eq.className}` : `Subject: ${eq.subject || "General"}`}
                    </div>
                    <div className="muted">📞 {eq.phone} {eq.email && `• ✉️ ${eq.email}`}</div>
                    {eq.previousSchool && (
                      <div className="muted">Prev School: {eq.previousSchool}</div>
                    )}
                    {eq.message && <p className="muted mt-1">{eq.message}</p>}
                    {eq.adminNotes && (
                      <div className="info-box mt-1">
                        <small><strong>Admin Note:</strong> {eq.adminNotes}</small>
                      </div>
                    )}

                    <div className="record-card-actions">
                      <button className="btn btn-outline btn-sm" onClick={() => startEditEnquiry(eq)}>
                        Edit Status
                      </button>
                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => handleDeleteEnquiry(eq._id)}
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
