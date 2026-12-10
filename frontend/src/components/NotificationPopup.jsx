import React from "react";
import { Link } from "react-router-dom";
import "./NotificationPopup.css";

export default function NotificationPopup({ notice, onClose }) {
  if (!notice) return null;

  return (
    <div className="popup-overlay" onClick={onClose}>
      <div
        className="popup-card"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="popup-title"
      >
        {/* Popup Header */}
        <div className="popup-header">
          <span className="popup-badge">Important Announcement • LIVE</span>

          <button
            className="popup-close"
            onClick={onClose}
            aria-label="Close"
            type="button"
          >
            ×
          </button>
        </div>

        {/* Popup Body */}
        <div className="popup-body">
          <h3 id="popup-title">{notice.title}</h3>

          <p>{notice.message}</p>

          <div className="popup-meta">
            Published by School Admin •{" "}
            {notice.createdAt
              ? new Date(notice.createdAt).toLocaleDateString("en-IN", {
                  day: "2-digit",
                  month: "short",
                  year: "numeric",
                })
              : "Recently"}
          </div>
        </div>

        {/* Popup Footer */}
        <div className="popup-footer">
          <Link
            to="/admission"
            className="btn btn-outline btn-sm"
            onClick={onClose}
          >
            Apply Admission
          </Link>

          <button
            className="btn btn-primary btn-sm"
            onClick={onClose}
            type="button"
          >
            Okay, Got It
          </button>
        </div>
      </div>
    </div>
  );
}
