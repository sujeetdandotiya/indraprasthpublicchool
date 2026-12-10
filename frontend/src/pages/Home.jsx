import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api, { getImageUrl } from "../api";
import { SCHOOL_CONFIG } from "../config";
import NotificationPopup from "../components/NotificationPopup";
import {
  Tilt3DCard,
  ThreeDSchoolBus,
  ThreeDCampusVisual,
  ThreeDBookIcon,
  ThreeDScienceIcon,
  ThreeDTrophyIcon,
  ThreeDShieldIcon,
} from "../components/ThreeDArt";

const ALL_CLASSES = [
  "All",
  "Nursery",
  "LKG",
  "UKG",
  "Class 1",
  "Class 2",
  "Class 3",
  "Class 4",
  "Class 5",
  "Class 6",
  "Class 7",
  "Class 8",
  "Class 9",
  "Class 10",
  "Class 11",
  "Class 12",
];

const DEFAULT_SLIDES = [
  {
    title: "Welcome to Our School",
    subtitle:
      "Quality Education, Modern Smart Classrooms & Holistic Development from Nursery to Class 12.",
    badge: "Admissions Open 2026–27",
    imageUrl:
      "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=1600&q=85",
  },
];

export default function Home({ settings }) {
  const [slideIdx, setSlideIdx] = useState(0);
  const [teachers, setTeachers] = useState([]);
  const [gallery, setGallery] = useState([]);
  const [galleryCat, setGalleryCat] = useState("All");
  const [lightboxImg, setLightboxImg] = useState(null);

  const [homework, setHomework] = useState([]);
  const [selectedClass, setSelectedClass] = useState("All");
  const [selectedDate, setSelectedDate] = useState("");

  const [notices, setNotices] = useState([]);
  const [popupNotice, setPopupNotice] = useState(null);

  const schoolName = settings?.schoolName || SCHOOL_CONFIG.NAME;
  const tagline = settings?.tagline || SCHOOL_CONFIG.TAGLINE;
  const affiliation = settings?.affiliation || SCHOOL_CONFIG.AFFILIATION;
  const address = settings?.address || SCHOOL_CONFIG.ADDRESS;
  const phone = settings?.phone || SCHOOL_CONFIG.PHONE;
  const email = settings?.email || SCHOOL_CONFIG.EMAIL;
  const principalName = settings?.principalName || SCHOOL_CONFIG.PRINCIPAL_NAME;
  const logoUrl = settings?.logoUrl;

  const slides =
    Array.isArray(settings?.heroSlides) && settings.heroSlides.length > 0
      ? settings.heroSlides
      : DEFAULT_SLIDES;

  useEffect(() => {
    setSlideIdx(0);
  }, [slides.length]);

  useEffect(() => {
    if (slides.length <= 1) return;
    const timer = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % slides.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [slides.length]);

  useEffect(() => {
    const fetchAll = async () => {
      try {
        const [tRes, gRes, hRes, nRes] = await Promise.all([
          api.get("/teachers"),
          api.get("/gallery"),
          api.get("/homework"),
          api.get("/notifications"),
        ]);
        const teacherList = Array.isArray(tRes.data) ? tRes.data : [];
        const galleryList = Array.isArray(gRes.data) ? gRes.data : [];
        const homeworkList = Array.isArray(hRes.data) ? hRes.data : [];
        const noticeList = Array.isArray(nRes.data) ? nRes.data : [];

        setTeachers(teacherList);
        setGallery(galleryList);
        setHomework(homeworkList);
        setNotices(noticeList);

        const activePopup = noticeList.find((n) => n?.isPopup);
        if (activePopup) setPopupNotice(activePopup);
      } catch (err) {
        console.error("Error loading homepage data:", err);
      }
    };
    fetchAll();
  }, []);

  const filteredHomework = homework.filter((h) => {
    const classOk = selectedClass === "All" || h.className === selectedClass;
    const dateOk = !selectedDate || h.date === selectedDate;
    return classOk && dateOk;
  });

  const galleryCategories = [
    "All",
    ...new Set(gallery.map((g) => g.category || "Campus")),
  ];
  const filteredGallery =
    galleryCat === "All"
      ? gallery
      : gallery.filter((g) => (g.category || "Campus") === galleryCat);

  const currentSlide = slides[slideIdx] || slides[0];
  const now = new Date();
  const todayStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;

  return (
    <main>
      {/* Dynamic Notification Popup */}
      <NotificationPopup
        notice={popupNotice}
        onClose={() => setPopupNotice(null)}
      />

      {/* Lightbox Modal for Gallery */}
      {lightboxImg && (
        <div className="popup-overlay" onClick={() => setLightboxImg(null)}>
          <div className="lightbox-card" onClick={(e) => e.stopPropagation()}>
            <button
              className="lightbox-close"
              onClick={() => setLightboxImg(null)}
            >
              ×
            </button>
            <img
              src={getImageUrl(lightboxImg.imageUrl)}
              alt={lightboxImg.title}
            />
            <div className="lightbox-info">
              <strong>{lightboxImg.title}</strong>
              <span>{lightboxImg.category}</span>
            </div>
          </div>
        </div>
      )}

      {/* SECTION 1: HERO BANNER WITH ADMIN-UPLOADED BACKGROUND + PROMINENT 3D CAMPUS VISUAL ON FRONT */}
      <section
        className="hero-section"
        style={{
          backgroundImage: `url(${getImageUrl(currentSlide.imageUrl)})`,
        }}
      >
        <div className="hero-overlay">
          <div className="container hero-grid">
            <div className="hero-content">
              <span className="pill">
                {currentSlide.badge || "Admissions Open 2026–27"}
              </span>
              <h1>{currentSlide.title || `Welcome to ${schoolName}`}</h1>
              <p>{currentSlide.subtitle || tagline}</p>
              <div className="hero-actions">
                <Link to="/admission" className="btn btn-gold">
                  Online Admission Form
                </Link>
                <Link to="/fees-structure" className="btn btn-glass">
                  Fees Structure Cards
                </Link>
                <a href="#homework" className="btn btn-light">
                  Daily Homework
                </a>
              </div>

              {slides.length > 1 && (
                <div className="slider-dots">
                  {slides.map((_, i) => (
                    <button
                      key={i}
                      className={`dot ${i === slideIdx ? "active" : ""}`}
                      onClick={() => setSlideIdx(i)}
                      aria-label={`Slide ${i + 1}`}
                    />
                  ))}
                </div>
              )}
            </div>

            <div className="hero-visual-col">
              <ThreeDCampusVisual
                teacherCount={teachers.length}
                schoolName={schoolName}
              />
            </div>
          </div>
        </div>
      </section>

      {/* LIVE ANNOUNCEMENT TICKER */}
      {notices.length > 0 && (
        <div className="notice-ticker">
          <div className="container ticker-inner">
            <span className="ticker-label">📢 LATEST UPDATES</span>
            <div className="ticker-track">
              {notices.map((n) => (
                <span key={n._id} className="ticker-item">
                  <strong>{n.title}:</strong> {n.message}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* SECTION 2: ABOUT OUR SCHOOL */}
      <section id="about" className="section bg-white">
        <div className="container grid-2 align-center">
          <div>
            <span className="section-tag">About {schoolName}</span>
            <h2>Nurturing Excellence, Character & Modern Innovation</h2>
            <p className="lead-sm">
              Located at <strong>{address}</strong>, {schoolName} provides a
              disciplined, supportive, and technology-rich learning environment
              from Nursery to Class 12.
            </p>
            <ul className="check-list">
              <li>
                100% CBSE Board Results with dedicated doubt-clearing mentorship
              </li>
              <li>
                Smart interactive classrooms, modern science & computer labs
              </li>
              <li>
                Daily digital homework portal & GPS-tracked transport fleet
              </li>
            </ul>
            <div className="mt-2 flex-wrap-gap">
              <Link to="/admission" className="btn btn-primary">
                Apply for Admission
              </Link>
              <Link to="/contact" className="btn btn-outline">
                Contact School Office
              </Link>
            </div>
          </div>

          <Tilt3DCard>
            <div className="image-frame-3d">
              <img
                className="rounded-img"
                src="https://images.unsplash.com/photo-1562774053-701939374585?w=900&q=85"
                alt={schoolName}
              />
              <div className="floating-badge-bottom">
                <span>🏫 {affiliation}</span>
              </div>
            </div>
          </Tilt3DCard>
        </div>
      </section>

      {/* SECTION 3: PRINCIPAL MESSAGE & VISION/MISSION */}
      <section id="administration" className="section bg-light">
        <div className="container grid-2 align-center">
          <Tilt3DCard>
            <img
              className="rounded-img principal-img"
              src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=700&q=85"
              alt={principalName}
            />
          </Tilt3DCard>
          <div>
            <span className="section-tag">Principal's Desk</span>
            <h2>Message from the Principal</h2>
            <blockquote className="quote">
              "Education is not merely the filling of a vessel, but the kindling
              of a flame. At {schoolName}, we empower every child with strong
              moral roots and modern skills."
            </blockquote>
            <p className="bold-text mb-2">
              — {principalName}, Principal ({schoolName})
            </p>

            <div className="grid-2">
              <div className="mini-card">
                <h4>Our Vision</h4>
                <p className="muted">
                  To build confident, ethical, and future-ready learners who
                  lead with wisdom.
                </p>
              </div>
              <div className="mini-card">
                <h4>Our Mission</h4>
                <p className="muted">
                  Interactive teaching, caring faculty, and equal focus on
                  academics & sports.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: ACHIEVEMENTS & MILESTONES WITH 3D ICONS */}
      <section className="section bg-navy text-white">
        <div className="container">
          <div className="section-head">
            <span className="section-tag light">Pride & Excellence</span>
            <h2>School Achievements & Highlights</h2>
          </div>
          <div className="grid-4 stats-grid">
            <Tilt3DCard className="stat-card">
              <ThreeDTrophyIcon />
              <h3>1,800+</h3>
              <p>Happy Students</p>
            </Tilt3DCard>
            <Tilt3DCard className="stat-card">
              <ThreeDBookIcon />
              <h3>{teachers.length || 35}+</h3>
              <p>Qualified Teachers</p>
            </Tilt3DCard>
            <Tilt3DCard className="stat-card">
              <ThreeDScienceIcon />
              <h3>100%</h3>
              <p>Board Pass Result</p>
            </Tilt3DCard>
            <Tilt3DCard className="stat-card">
              <ThreeDShieldIcon />
              <h3>100%</h3>
              <p>CCTV & GPS Safety</p>
            </Tilt3DCard>
          </div>
        </div>
      </section>

      {/* SECTION 5: COMPACT 3D TEACHER CARDS (NO EMAIL OR MOBILE SHOWN) */}
      <section id="teachers" className="section bg-white">
        <div className="container">
          <div className="section-head">
            <span className="section-tag">Expert Faculty</span>
            <h2>Our Qualified Teachers</h2>
            <p className="lead">
              Dedicated mentors inspiring students with deep subject knowledge
              and experience.
            </p>
          </div>

          {teachers.length === 0 ? (
            <p className="empty-msg">
              Abhi koi teacher add nahi kiya gaya hai.
            </p>
          ) : (
            <div className="teacher-compact-grid">
              {teachers.map((t) => (
                <Tilt3DCard
                  key={t._id}
                  className="teacher-card-compact"
                  maxTilt={12}
                >
                  {/* Decorative 3D Corner Emblem */}
                  <div className="teacher-3d-corner" aria-hidden="true">
                    🎓
                  </div>

                  {/* 3D Elevated Portrait Frame */}
                  <div className="teacher-photo-3d-wrap">
                    <div className="teacher-photo-3d-ring">
                      <img
                        src={getImageUrl(t.photo)}
                        alt={t.name}
                        className="teacher-photo-compact"
                      />
                    </div>
                    <span className="teacher-exp-pill">
                      ⭐ {t.experience || "5+ Yrs"}
                    </span>
                  </div>

                  <h4 className="teacher-name-compact">{t.name}</h4>
                  <span className="subject-badge-compact">{t.subject}</span>

                  <div className="teacher-qual-chip">
                    <span>📘</span>
                    <span>{t.qualification || "B.Ed / Post Graduate"}</span>
                  </div>
                </Tilt3DCard>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* SECTION 6: SAFE GPS TRANSPORT & 3D SCHOOL BUS SHOWCASE */}
      <section
        id="transport"
        className="section bg-navy text-white transport-section"
      >
        <div className="container grid-2 align-center">
          <div>
            <span className="section-tag light">Safe Campus Transport</span>
            <h2>GPS-Enabled School Bus Fleet</h2>
            <p className="lead-light">
              Safe, punctual, and comfortable door-to-door transport covering
              Gohad Chauraha, Bhind Road, and nearby areas with trained drivers
              and female attendants.
            </p>
            <div className="transport-features">
              <div className="t-feat">
                <span>🛰️</span>
                <div>
                  <strong>Live GPS Tracking</strong>
                  <p>
                    Real-time bus route monitoring for complete parent peace of
                    mind.
                  </p>
                </div>
              </div>
              <div className="t-feat">
                <span>📹</span>
                <div>
                  <strong>Onboard CCTV & First Aid</strong>
                  <p>
                    Speed-governed buses equipped with cameras and medical kits.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div>
            <ThreeDSchoolBus schoolName={schoolName} />
          </div>
        </div>
      </section>

      {/* SECTION 7: ACADEMIC WINGS & CAMPUS FACILITIES */}
      <section id="school" className="section bg-light">
        <div className="container">
          <div className="section-head">
            <span className="section-tag">Infrastructure & Wings</span>
            <h2>Modern Campus Facilities</h2>
          </div>

          <div className="grid-3 mb-2">
            <Tilt3DCard className="card facility-card">
              <ThreeDBookIcon />
              <h3>Smart Classrooms & Library</h3>
              <p>
                Interactive digital panels and 15,000+ reference books for
                visual conceptual clarity.
              </p>
            </Tilt3DCard>
            <Tilt3DCard className="card facility-card">
              <ThreeDScienceIcon />
              <h3>Physics, Chemistry & Computer Labs</h3>
              <p>
                Hands-on practical labs and 1:1 modern computers with coding &
                AI fundamentals.
              </p>
            </Tilt3DCard>
            <Tilt3DCard className="card facility-card">
              <ThreeDTrophyIcon />
              <h3>Sports & Co-Curricular Arena</h3>
              <p>
                Cricket, Football, Volleyball, Yoga, Athletics, Music & Annual
                Cultural Events.
              </p>
            </Tilt3DCard>
          </div>
        </div>
      </section>

      {/* SECTION 8: DYNAMIC PHOTO GALLERY (CLOUDINARY) */}
      <section id="gallery" className="section bg-white">
        <div className="container">
          <div className="section-head">
            <span className="section-tag">Campus Moments</span>
            <h2>School Photo Gallery</h2>
          </div>

          {galleryCategories.length > 1 && (
            <div className="filter-bar">
              {galleryCategories.map((cat) => (
                <button
                  key={cat}
                  className={`filter-btn ${galleryCat === cat ? "active" : ""}`}
                  onClick={() => setGalleryCat(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          )}

          {filteredGallery.length === 0 ? (
            <p className="empty-msg">
              Abhi gallery mein koi photo upload nahi hui hai.
            </p>
          ) : (
            <div className="grid-4">
              {filteredGallery.map((img) => (
                <button
                  type="button"
                  className="gallery-card clickable-card"
                  key={img._id}
                  onClick={() => setLightboxImg(img)}
                  aria-label={`Open photo: ${img.title || "School gallery image"}`}
                  style={{
                    border: "none",
                    padding: 0,
                    background: "transparent",
                    font: "inherit",
                    color: "inherit",
                    textAlign: "left",
                    cursor: "pointer",
                  }}
                >
                  <img src={getImageUrl(img.imageUrl)} alt={img.title} />
                  <div className="gallery-caption">
                    <strong>{img.title}</strong>
                    <span>{img.category}</span>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* SECTION 9: DAILY HOMEWORK (DATE-WISE & CLASS-WISE FILTER) */}
      <section id="homework" className="section bg-primary-soft">
        <div className="container">
          <div className="section-head">
            <span className="section-tag">Daily Study Portal</span>
            <h2>Date-Wise & Class-Wise Homework</h2>
            <p className="lead">
              Apni Class aur Date select karke aaj ka ya kisi bhi din ka
              homework dekhein.
            </p>
          </div>

          <div className="hw-filter-panel">
            <div className="hw-filter-group">
              <label htmlFor="hw-class-select">Select Class:</label>
              <select
                id="hw-class-select"
                value={selectedClass}
                onChange={(e) => setSelectedClass(e.target.value)}
              >
                {ALL_CLASSES.map((cls) => (
                  <option key={cls} value={cls}>
                    {cls === "All" ? "All Classes (Nursery - 12)" : cls}
                  </option>
                ))}
              </select>
            </div>

            <div className="hw-filter-group">
              <label htmlFor="hw-date-select">Select Date:</label>
              <input
                id="hw-date-select"
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
              />
            </div>

            <div className="hw-filter-actions">
              <button
                type="button"
                className={`btn btn-sm ${selectedDate === todayStr ? "btn-primary" : "btn-outline"}`}
                onClick={() => setSelectedDate(todayStr)}
              >
                Today's Homework
              </button>
              {(selectedDate || selectedClass !== "All") && (
                <button
                  type="button"
                  className="btn btn-sm btn-light"
                  onClick={() => {
                    setSelectedDate("");
                    setSelectedClass("All");
                  }}
                >
                  Show All
                </button>
              )}
            </div>
          </div>

          {filteredHomework.length === 0 ? (
            <div className="card text-center empty-box">
              <p className="empty-msg">
                Selected Class ({selectedClass}){" "}
                {selectedDate ? `aur Date (${selectedDate})` : ""} ke liye koi
                homework nahi mila.
              </p>
              <button
                className="btn btn-outline btn-sm"
                onClick={() => {
                  setSelectedDate("");
                  setSelectedClass("All");
                }}
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid-3">
              {filteredHomework.map((hw) => (
                <Tilt3DCard key={hw._id} className="card hw-card">
                  <div className="hw-top">
                    <span className="class-badge">{hw.className}</span>
                    <span className="date-pill">📅 {hw.date}</span>
                  </div>
                  <div className="hw-subject">{hw.subject}</div>
                  <h3>{hw.title}</h3>
                  <p>{hw.description}</p>
                  {hw.teacherName && (
                    <div className="hw-footer">
                      Assigned by: <strong>{hw.teacherName}</strong>
                    </div>
                  )}
                </Tilt3DCard>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* SECTION 10: NOTICE BOARD */}
      <section id="notices" className="section bg-white">
        <div className="container">
          <div className="section-head">
            <span className="section-tag">Announcements</span>
            <h2>School Notice Board</h2>
          </div>
          {notices.length === 0 ? (
            <p className="empty-msg">Abhi koi active notice nahi hai.</p>
          ) : (
            <div className="grid-2">
              {notices.map((n) => (
                <div className="card notice-card" key={n._id}>
                  <div className="notice-top">
                    <span className="popup-badge">Notice</span>
                    <span className="date-text">
                      {new Date(n.createdAt).toLocaleDateString("en-IN", {
                        day: "2-digit",
                        month: "short",
                        year: "numeric",
                      })}
                    </span>
                  </div>
                  <h3>{n.title}</h3>
                  <p>{n.message}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* SECTION 11: ADMISSION CALL TO ACTION */}
      <section className="section bg-navy text-white">
        <div className="container text-center narrow">
          <span className="section-tag light">Admissions 2026–27</span>
          <h2>Ready to Join {schoolName}?</h2>
          <p className="lead-light">
            Admissions are open from Nursery to Class 12. Check transparent
            class-wise fees cards or submit your online admission form in 1
            minute.
          </p>
          <div className="hero-actions justify-center">
            <Link to="/admission" className="btn btn-gold">
              Fill Admission Form
            </Link>
            <Link to="/fees-structure" className="btn btn-glass">
              View Fees Cards
            </Link>
            <Link to="/contact" className="btn btn-light">
              Contact Us
            </Link>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="container grid-3">
          <div>
            <div className="flex-row mb-1">
              {logoUrl ? (
                <img
                  src={getImageUrl(logoUrl)}
                  alt={schoolName}
                  className="brand-logo-img"
                />
              ) : (
                <div className="brand-logo-3d">IPS</div>
              )}
              <h3>{schoolName}</h3>
            </div>
            <p>{tagline}</p>
            <p className="muted-light">{affiliation}</p>
          </div>
          <div>
            <h4>School Campus Address</h4>
            <p>📍 {address}</p>
            <p>📞 {phone}</p>
            <p>✉️ {email}</p>
          </div>
          <div>
            <h4>Quick Navigation</h4>
            <ul className="footer-links">
              <li>
                <Link to="/fees-structure">Class-Wise Fees Structure</Link>
              </li>
              <li>
                <Link to="/admission">Online Admission Form</Link>
              </li>
              <li>
                <Link to="/contact">Contact Form</Link>
              </li>
              <li>
                <a href="#teachers">Our Teachers</a>
              </li>
              <li>
                <a href="#homework">Date-Wise Homework</a>
              </li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          © {new Date().getFullYear()} {schoolName} • {address}. All Rights
          Reserved.
        </div>
      </footer>
    </main>
  );
}
