import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api";
import { SCHOOL_CONFIG } from "../config";
import { Tilt3DCard } from "../components/ThreeDArt";

export default function FeesStructure({ settings }) {
  const [fees, setFees] = useState([]);
  const [selectedClass, setSelectedClass] = useState("All");
  const [loading, setLoading] = useState(true);

  const schoolName = settings?.schoolName || SCHOOL_CONFIG.NAME;

  useEffect(() => {
    const loadFees = async () => {
      try {
        const res = await api.get("/fees");
        setFees(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    loadFees();
  }, []);

  const classOptions = ["All", ...new Set(fees.map((f) => f.className))];
  const filteredFees =
    selectedClass === "All" ? fees : fees.filter((f) => f.className === selectedClass);

  return (
    <div className="page-container">
      <div className="page-hero bg-navy text-white">
        <div className="container text-center narrow">
          <span className="pill">Session 2026–27 • Class-Wise Fee Cards</span>
          <h1>{schoolName} — Fees Structure</h1>
          <p className="lead-light">
            Nursery se Class 12 tak har class ki Admission Fee, Monthly Fee, Annual Fee aur
            Transport Fee ki poori jankari niche cards mein dekhein.
          </p>
        </div>
      </div>

      <div className="container section">
        {/* Class Filter Pills */}
        <div className="filter-bar">
          {classOptions.map((cls) => (
            <button
              key={cls}
              className={`filter-btn ${selectedClass === cls ? "active" : ""}`}
              onClick={() => setSelectedClass(cls)}
            >
              {cls === "All" ? "All Classes (Nursery - 12)" : cls}
            </button>
          ))}
        </div>

        {loading ? (
          <p className="text-center muted">Loading fee cards...</p>
        ) : filteredFees.length === 0 ? (
          <div className="card text-center">
            <p className="empty-msg">Abhi koi fee card add nahi kiya gaya hai.</p>
          </div>
        ) : (
          <div className="grid-3">
            {filteredFees.map((f) => (
              <Tilt3DCard key={f._id} className="card fee-card-premium" maxTilt={8}>
                <div className="flex-between">
                  <span className="class-badge">{f.className}</span>
                  <span className="freq-badge">{f.feeTitle || "Academic Wing"}</span>
                </div>

                <div className="fee-price-tag">
                  ₹{Number(f.monthlyFee || 0).toLocaleString("en-IN")}
                  <span> / Month</span>
                </div>

                <div className="fee-4grid">
                  <div className="fee-box-item">
                    <span className="fb-label">🎟️ Admission Fee</span>
                    <strong>₹{Number(f.admissionFee || 0).toLocaleString("en-IN")}</strong>
                    <small>One-Time</small>
                  </div>

                  <div className="fee-box-item highlight">
                    <span className="fb-label">📅 Monthly Fee</span>
                    <strong>₹{Number(f.monthlyFee || 0).toLocaleString("en-IN")}</strong>
                    <small>Per Month</small>
                  </div>

                  <div className="fee-box-item">
                    <span className="fb-label">🏛️ Annual Fee</span>
                    <strong>₹{Number(f.annualFee || 0).toLocaleString("en-IN")}</strong>
                    <small>Per Year</small>
                  </div>

                  <div className="fee-box-item">
                    <span className="fb-label">🚌 Transport Fee</span>
                    <strong>₹{Number(f.transportFee || 0).toLocaleString("en-IN")}</strong>
                    <small>Per Month (Opt.)</small>
                  </div>
                </div>

                {f.description && <p className="muted mt-1">{f.description}</p>}

                <Link
                  to="/admission"
                  className="btn btn-primary btn-sm full-width mt-2 text-center"
                >
                  Apply Admission for {f.className}
                </Link>
              </Tilt3DCard>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
