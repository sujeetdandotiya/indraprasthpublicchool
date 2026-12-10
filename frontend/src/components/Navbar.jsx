import React, { useState, useRef, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { SCHOOL_CONFIG } from "../config";
import { getImageUrl } from "../api";
import "./Navbar.css";

export default function Navbar({ user, onLogout, settings, remainingSec }) {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState(null);
  const dropdownRef = useRef(null);

  const schoolName = settings?.schoolName || SCHOOL_CONFIG.NAME;
  const phone = settings?.phone || SCHOOL_CONFIG.PHONE;
  const email = settings?.email || SCHOOL_CONFIG.EMAIL;
  const address = settings?.address || SCHOOL_CONFIG.ADDRESS;
  const logoUrl = settings?.logoUrl;

  const formatTimer = (sec) => {
    const mins = Math.floor(sec / 60);
    const rem = sec % 60;
    return `${mins}:${rem < 10 ? "0" : ""}${rem}`;
  };

  const closeAll = () => {
    setMenuOpen(false);
    setActiveMenu(null);
  };

  useEffect(() => {
    const handleOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setActiveMenu(null);
      }
    };

    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  const dropdowns = [
    {
      name: "About Us",
      items: [["About & Principal", "/#about", "🏫"]],
    },
    {
      name: "Administration",
      items: [["Our Teachers", "/#teachers", "👨‍🏫"]],
    },
    {
      name: "School",
      items: [
        ["Date-Wise Homework", "/#homework", "📚"],
        ["School Transport", "/#transport", "🚌"],
      ],
    },
    {
      name: "Admission",
      items: [
        ["Admission Form", "/admission", "📝"],
        ["Fees Structure", "/fees-structure", "💰"],
      ],
    },
    {
      name: "Media",
      items: [
        ["Photo Gallery", "/#gallery", "🖼️"],
        ["Notice Board", "/#notices", "📢"],
      ],
    },
    {
      name: "Tutorials",
      items: [["Homework", "/#homework", "📖"]],
    },
  ];

  return (
    <header className="school-header">
      {/* TOP CONTACT BAR */}
      <div className="top-info-header">
        <div className="top-info-inner">
          <span className="dise-code">Dise Code 23030722013</span>

          <div className="top-contact-items">
            <a href={`tel:${phone}`}>☎ {phone}</a>

            <a href={`mailto:${email}`}>✉ {email}</a>
          </div>
        </div>
      </div>

      {/* SCHOOL BRANDING */}
      <div className="school-branding">
        <Link to="/" className="school-logo">
          {logoUrl ? (
            <img src={getImageUrl(logoUrl)} alt={schoolName} />
          ) : (
            <div className="logo-placeholder">IPS</div>
          )}
        </Link>

        <div className="school-brand-content">
          <h1>{schoolName}</h1>
          <p>{settings?.affiliation || SCHOOL_CONFIG.AFFILIATION}</p>
          <div className="school-address">{address}</div>
        </div>
      </div>

      {/* MAIN NAVIGATION */}
      <div className="main-navigation">
        <button
          className="mobile-menu-btn"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? "✕" : "☰"}
        </button>

        <nav className={`navigation-links ${menuOpen ? "show" : ""}`}>
          <Link
            to="/"
            onClick={closeAll}
            className={location.pathname === "/" ? "active" : ""}
          >
            HOME
          </Link>

          {dropdowns.map((menu) => (
            <div className="nav-dropdown" key={menu.name} ref={undefined}>
              <button
                className={activeMenu === menu.name ? "active" : ""}
                onClick={() =>
                  setActiveMenu(activeMenu === menu.name ? null : menu.name)
                }
              >
                {menu.name.toUpperCase()}
                <span className="nav-arrow">⌄</span>
              </button>

              {activeMenu === menu.name && (
                <div className="dropdown-menu">
                  {menu.items.map(([label, path, icon]) => (
                    <Link key={label} to={path} onClick={closeAll}>
                      <span>{icon}</span>
                      {label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}

          <Link to="/#mandatory-disclosure" onClick={closeAll}>
            MANDATORY DISCLOSURE
          </Link>

         

          <Link
            to="/contact"
            onClick={closeAll}
            className={location.pathname === "/contact" ? "active" : ""}
          >
            CONTACT US
          </Link>

          {!user ? (
            <Link to="/login" className="nav-login" onClick={closeAll}>
              🔐 LOGIN
            </Link>
          ) : (
            <div className="nav-user-actions">
              <span className="session-timer-badge">
                🔒 {formatTimer(remainingSec)}
              </span>

              <Link
                to={user.role === "admin" ? "/admin" : "/teacher"}
                className="nav-dashboard-btn"
                onClick={closeAll}
              >
                {user.role === "admin" ? "ADMIN PANEL" : "TEACHER PANEL"}
              </Link>

              <button
                className="nav-logout-btn"
                onClick={() => {
                  closeAll();
                  onLogout("Manually logged out.");
                }}
              >
                LOGOUT
              </button>
            </div>
          )}
        </nav>
      </div>
    </header>
  );
}
