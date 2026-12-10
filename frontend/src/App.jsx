import React, { useState, useEffect, useRef, useCallback } from "react";
import { Routes, Route, Navigate, useNavigate } from "react-router-dom";
import api from "./api";
import { SCHOOL_CONFIG } from "./config";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import FeesStructure from "./pages/FeesStructure";
import AdmissionPage from "./pages/AdmissionPage";
import ContactPage from "./pages/ContactPage";
import Login from "./pages/Login";
import AdminDashboard from "./pages/AdminDashboard";
import TeacherDashboard from "./pages/TeacherDashboard";

const INACTIVITY_LIMIT_MS = 5 * 60 * 1000; // 5 Minutes Auto-Logout
const TAB_SESSION_KEY = "ips_active_tab_session";

export default function App() {
  const [user, setUser] = useState(null);
  const [authChecking, setAuthChecking] = useState(true);
  const [settings, setSettings] = useState(null);
  const [logoutNotice, setLogoutNotice] = useState("");
  const [remainingSec, setRemainingSec] = useState(300);

  const lastActivityRef = useRef(Date.now());
  const navigate = useNavigate();

  const loadSettings = useCallback(async () => {
    try {
      const res = await api.get("/settings");
      setSettings(res.data);
      if (res.data?.schoolName) {
        document.title = `${res.data.schoolName} | Official Portal`;
      }
    } catch (err) {
      console.error("Failed to fetch site settings:", err);
    }
  }, []);

  // Verify per-tab sessionStorage + HttpOnly cookie on initial load
  useEffect(() => {
    loadSettings();

    const checkSession = async () => {
      // If user closed the previous tab and opened a new tab, sessionStorage is empty -> force logout!
      const isTabActive = sessionStorage.getItem(TAB_SESSION_KEY) === "1";
      if (!isTabActive) {
        try {
          await api.post("/auth/logout");
        } catch {
          // ignore
        }
        setUser(null);
        setAuthChecking(false);
        return;
      }

      try {
        const res = await api.get("/auth/me");
        if (res.data?.user) {
          setUser(res.data.user);
          lastActivityRef.current = Date.now();
        } else {
          sessionStorage.removeItem(TAB_SESSION_KEY);
          setUser(null);
        }
      } catch {
        sessionStorage.removeItem(TAB_SESSION_KEY);
        setUser(null);
      } finally {
        setAuthChecking(false);
      }
    };

    checkSession();
  }, [loadSettings]);

  const handleLogout = useCallback(
    async (reason = "") => {
      sessionStorage.removeItem(TAB_SESSION_KEY);
      try {
        await api.post("/auth/logout");
      } catch {
        // Ignore network errors on logout
      }
      setUser(null);
      setRemainingSec(300);
      if (reason) {
        setLogoutNotice(reason);
      }
      navigate("/login");
    },
    [navigate]
  );

  // Direct Tab Close ("tab se direct cut kar do to logout ho jaye")
  useEffect(() => {
    if (!user) return;

    const triggerTabCloseLogout = () => {
      sessionStorage.removeItem(TAB_SESSION_KEY);
      const logoutUrl = `${SCHOOL_CONFIG.API_BASE_URL}/api/auth/logout`;
      try {
        fetch(logoutUrl, {
          method: "POST",
          credentials: "include",
          keepalive: true,
          headers: { "Content-Type": "application/json" },
          body: "{}",
        });
      } catch {
        if (navigator.sendBeacon) {
          navigator.sendBeacon(logoutUrl);
        }
      }
    };

    window.addEventListener("pagehide", triggerTabCloseLogout);
    window.addEventListener("beforeunload", triggerTabCloseLogout);

    return () => {
      window.removeEventListener("pagehide", triggerTabCloseLogout);
      window.removeEventListener("beforeunload", triggerTabCloseLogout);
    };
  }, [user]);

  // Listen to backend 401 unauthorized events
  useEffect(() => {
    const onExpiredEvent = (e) => {
      if (user) {
        sessionStorage.removeItem(TAB_SESSION_KEY);
        setUser(null);
        setLogoutNotice(e.detail || "Session expired due to 5 minutes of inactivity.");
        navigate("/login");
      }
    };
    window.addEventListener("school:session-expired", onExpiredEvent);
    return () => window.removeEventListener("school:session-expired", onExpiredEvent);
  }, [user, navigate]);

  // 5-Minute Inactivity Auto-Logout Tracker
  useEffect(() => {
    if (!user) return;

    lastActivityRef.current = Date.now();
    setRemainingSec(300);

    const resetActivity = () => {
      lastActivityRef.current = Date.now();
    };

    const events = ["mousemove", "mousedown", "keydown", "scroll", "touchstart", "click"];
    events.forEach((ev) => window.addEventListener(ev, resetActivity, { passive: true }));

    const interval = setInterval(() => {
      const elapsed = Date.now() - lastActivityRef.current;
      const left = Math.max(0, Math.ceil((INACTIVITY_LIMIT_MS - elapsed) / 1000));
      setRemainingSec(left);

      if (elapsed >= INACTIVITY_LIMIT_MS) {
        handleLogout("Security Alert: 5 minute tak koi activity na hone ke karan auto-logout ho gaya hai.");
      }
    }, 1000);

    return () => {
      events.forEach((ev) => window.removeEventListener(ev, resetActivity));
      clearInterval(interval);
    };
  }, [user, handleLogout]);

  if (authChecking) {
    return (
      <div className="boot-loader">
        <div className="spinner-ring"></div>
        <p>Loading Indraprasth Public School...</p>
      </div>
    );
  }

  return (
    <div className="app-wrapper">
      <Navbar
        user={user}
        onLogout={handleLogout}
        settings={settings}
        remainingSec={remainingSec}
      />

      <Routes>
        <Route path="/" element={<Home settings={settings} />} />
        <Route path="/fees-structure" element={<FeesStructure settings={settings} />} />
        <Route path="/admission" element={<AdmissionPage settings={settings} />} />
        <Route path="/contact" element={<ContactPage settings={settings} />} />
        <Route
          path="/login"
          element={
            user ? (
              <Navigate to={user.role === "admin" ? "/admin" : "/teacher"} replace />
            ) : (
              <Login
                onLogin={(loggedUser) => {
                  sessionStorage.setItem(TAB_SESSION_KEY, "1");
                  setLogoutNotice("");
                  lastActivityRef.current = Date.now();
                  setUser(loggedUser);
                }}
                logoutNotice={logoutNotice}
                settings={settings}
              />
            )
          }
        />
        <Route
          path="/admin"
          element={
            user && user.role === "admin" ? (
              <AdminDashboard
                user={user}
                settings={settings}
                onSettingsUpdated={loadSettings}
              />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />
        <Route
          path="/teacher"
          element={
            user && user.role === "teacher" ? (
              <TeacherDashboard user={user} onUserUpdated={setUser} />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
}
