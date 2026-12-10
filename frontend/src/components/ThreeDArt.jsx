import React, { useState } from "react";

/**
 * Interactive 3D Perspective Tilt Card Wrapper
 */
export function Tilt3DCard({ children, className = "", maxTilt = 10 }) {
  const [transform, setTransform] = useState(
    "perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)"
  );

  const handleMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -maxTilt;
    const rotateY = ((x - centerX) / centerX) * maxTilt;
    setTransform(
      `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(
        2
      )}deg) scale3d(1.02, 1.02, 1.02)`
    );
  };

  const handleLeave = () => {
    setTransform("perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)");
  };

  return (
    <div
      className={`tilt-3d-wrapper ${className}`}
      style={{ transform, transition: "transform 0.18s ease-out" }}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
    >
      {children}
    </div>
  );
}

/**
 * Rich 3D Isometric School Campus Building + Floating Graduation Cap, Books & Atom for Home Page Front
 */
export function ThreeDCampusVisual({ teacherCount = 25, schoolName = "Indraprasth Public School" }) {
  return (
    <Tilt3DCard className="hero-3d-panel" maxTilt={8}>
      <div className="hero-3d-glass">
        <div className="hero-3d-top-tag">
          <span>✨ 3D SMART CAMPUS</span>
          <span>CBSE • NURSERY TO 12TH</span>
        </div>

        <svg
          viewBox="0 0 460 360"
          className="hero-3d-svg"
          role="img"
          aria-label="3D Smart School Campus Illustration"
        >
          <defs>
            <linearGradient id="campusPlatform" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#1e3a8a" />
              <stop offset="100%" stopColor="#0f172a" />
            </linearGradient>
            <linearGradient id="wallLeft" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#f8fafc" />
              <stop offset="100%" stopColor="#cbd5e1" />
            </linearGradient>
            <linearGradient id="wallRight" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#e2e8f0" />
              <stop offset="100%" stopColor="#94a3b8" />
            </linearGradient>
            <linearGradient id="roofBlue" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#3b82f6" />
              <stop offset="100%" stopColor="#1d4ed8" />
            </linearGradient>
            <linearGradient id="gold3D" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#fef08a" />
              <stop offset="50%" stopColor="#f59e0b" />
              <stop offset="100%" stopColor="#b45309" />
            </linearGradient>
            <linearGradient id="capDark" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#1e293b" />
              <stop offset="100%" stopColor="#020617" />
            </linearGradient>
            <filter id="soft3dShadow" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="0" dy="14" stdDeviation="10" floodColor="#020617" floodOpacity="0.45" />
            </filter>
          </defs>

          {/* Glowing Orbital Halo Rings */}
          <ellipse
            cx="230"
            cy="210"
            rx="195"
            ry="68"
            fill="none"
            stroke="#60a5fa"
            strokeWidth="1.5"
            strokeDasharray="8 6"
            opacity="0.45"
          />
          <ellipse
            cx="230"
            cy="210"
            rx="170"
            ry="54"
            fill="none"
            stroke="#facc15"
            strokeWidth="1.5"
            strokeDasharray="6 6"
            opacity="0.4"
          />

          {/* Isometric Green Campus Base Platform */}
          <g filter="url(#soft3dShadow)">
            <polygon points="230,150 415,222 230,305 45,222" fill="#16a34a" />
            <polygon points="45,222 230,305 230,322 45,238" fill="#15803d" />
            <polygon points="415,222 230,305 230,322 415,238" fill="#166534" />

            {/* Campus Pathway */}
            <polygon points="205,255 255,255 275,295 185,295" fill="#cbd5e1" />

            {/* 3D SCHOOL BUILDING MAIN BLOCK */}
            {/* Left Wing */}
            <polygon points="95,165 175,132 175,215 95,248" fill="url(#wallLeft)" />
            <polygon points="88,162 175,126 190,134 103,170" fill="url(#roofBlue)" />
            {/* Left Wing Windows */}
            <polygon points="112,175 130,168 130,188 112,195" fill="#0284c7" />
            <polygon points="142,163 160,156 160,176 142,183" fill="#0284c7" />
            <polygon points="112,206 130,199 130,219 112,226" fill="#0284c7" />
            <polygon points="142,194 160,187 160,207 142,214" fill="#0284c7" />

            {/* Right Wing */}
            <polygon points="285,132 365,165 365,248 285,215" fill="url(#wallRight)" />
            <polygon points="270,134 285,126 372,162 357,170" fill="url(#roofBlue)" />
            {/* Right Wing Windows */}
            <polygon points="300,156 318,163 318,183 300,176" fill="#0369a1" />
            <polygon points="330,168 348,175 348,195 330,188" fill="#0369a1" />
            <polygon points="300,187 318,194 318,214 300,207" fill="#0369a1" />
            <polygon points="330,199 348,206 348,226 330,219" fill="#0369a1" />

            {/* Center Tower Block */}
            <polygon points="175,112 230,90 230,255 175,232" fill="#ffffff" />
            <polygon points="230,90 285,112 285,232 230,255" fill="#e2e8f0" />
            {/* Center Tower Pyramid Roof */}
            <polygon points="230,58 168,108 230,126" fill="#2563eb" />
            <polygon points="230,58 292,108 230,126" fill="#1e40af" />

            {/* School Clock & Gold Emblem on Tower */}
            <circle cx="230" cy="142" r="16" fill="#0f172a" stroke="#facc15" strokeWidth="3" />
            <line x1="230" y1="142" x2="230" y2="133" stroke="#facc15" strokeWidth="2" />
            <line x1="230" y1="142" x2="237" y2="142" stroke="#facc15" strokeWidth="2" />

            {/* Grand Entrance Arch */}
            <path d="M 212 252 L 212 215 Q 230 198 248 215 L 248 252 Z" fill="#1e3a8a" />
            <rect x="217" y="218" width="26" height="34" fill="#facc15" opacity="0.88" />
          </g>

          {/* FLOATING 3D GRADUATION CAP (TOP LEFT) */}
          <g className="float-slow" transform="translate(26, 18)">
            <polygon
              points="64,10 124,32 64,54 4,32"
              fill="url(#capDark)"
              stroke="#60a5fa"
              strokeWidth="1.8"
            />
            <path
              d="M 30 43 L 30 62 Q 64 76 98 62 L 98 43 L 64 54 Z"
              fill="#1e293b"
              stroke="#38bdf8"
              strokeWidth="1.2"
            />
            <circle cx="64" cy="32" r="4.5" fill="url(#gold3D)" />
            <path
              d="M 64 32 Q 98 40 108 66"
              fill="none"
              stroke="#facc15"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <circle cx="108" cy="68" r="4" fill="#f59e0b" />
          </g>

          {/* FLOATING 3D STACKED BOOKS & GLOBE (TOP RIGHT) */}
          <g transform="translate(318, 22)">
            {/* 3D Book Stack */}
            <polygon points="10,48 64,34 114,48 60,64" fill="#3b82f6" />
            <polygon points="10,48 60,64 60,74 10,58" fill="#1d4ed8" />
            <polygon points="114,48 60,64 60,74 114,58" fill="#f8fafc" />

            <polygon points="14,35 64,22 110,35 60,49" fill="#f59e0b" />
            <polygon points="14,35 60,49 60,58 14,44" fill="#d97706" />
            <polygon points="110,35 60,49 60,58 110,44" fill="#fef9c3" />

            {/* Glowing Knowledge Sphere */}
            <circle cx="62" cy="14" r="14" fill="#38bdf8" opacity="0.9" />
            <ellipse
              cx="62"
              cy="14"
              rx="14"
              ry="5"
              fill="none"
              stroke="#ffffff"
              strokeWidth="1.5"
            />
          </g>

          {/* Bottom Campus Name Ribbon */}
          <rect
            x="80"
            y="324"
            width="300"
            height="28"
            rx="14"
            fill="#0a1128"
            stroke="#facc15"
            strokeWidth="1.5"
          />
          <text
            x="230"
            y="342"
            textAnchor="middle"
            fill="#fde047"
            fontSize="11.5"
            fontWeight="800"
            letterSpacing="0.8"
            fontFamily="sans-serif"
          >
            {schoolName.toUpperCase()}
          </text>
        </svg>

        <div className="hero-3d-badges">
          <div className="glass-mini-stat">
            <strong>100%</strong>
            <span>Board Results</span>
          </div>
          <div className="glass-mini-stat">
            <strong>{teacherCount || 25}+</strong>
            <span>Expert Faculty</span>
          </div>
          <div className="glass-mini-stat">
            <strong>GPS</strong>
            <span>Smart Bus</span>
          </div>
        </div>
      </div>
    </Tilt3DCard>
  );
}

/**
 * Custom 3D Isometric School Bus Illustration with animated GPS waves
 */
export function ThreeDSchoolBus({ schoolName = "INDRAPRASTH PUBLIC SCHOOL" }) {
  return (
    <Tilt3DCard className="bus-3d-stage" maxTilt={8}>
      <div className="bus-3d-floating">
        <svg viewBox="0 0 640 420" className="bus-3d-svg" role="img" aria-label="3D GPS School Bus">
          <defs>
            <linearGradient id="busSideGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#fde047" />
              <stop offset="45%" stopColor="#facc15" />
              <stop offset="100%" stopColor="#eab308" />
            </linearGradient>
            <linearGradient id="busFrontGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#fef08a" />
              <stop offset="50%" stopColor="#f59e0b" />
              <stop offset="100%" stopColor="#d97706" />
            </linearGradient>
            <linearGradient id="busRoofGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#fef9c3" />
              <stop offset="100%" stopColor="#fde047" />
            </linearGradient>
            <linearGradient id="glassGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.95" />
              <stop offset="50%" stopColor="#0284c7" stopOpacity="0.92" />
              <stop offset="100%" stopColor="#0f172a" stopOpacity="0.96" />
            </linearGradient>
            <linearGradient id="headlightBeam" x1="100%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#fef08a" stopOpacity="0.7" />
              <stop offset="100%" stopColor="#fef08a" stopOpacity="0" />
            </linearGradient>
            <filter id="busShadow" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="0" dy="18" stdDeviation="14" floodColor="#0f172a" floodOpacity="0.35" />
            </filter>
          </defs>

          {/* GPS Satellite Signal Waves above bus */}
          <g className="gps-pulse" transform="translate(340, 48)">
            <circle cx="0" cy="0" r="10" fill="#22c55e" />
            <circle
              cx="0"
              cy="0"
              r="22"
              fill="none"
              stroke="#22c55e"
              strokeWidth="2.5"
              strokeDasharray="6 4"
            />
            <circle
              cx="0"
              cy="0"
              r="35"
              fill="none"
              stroke="#38bdf8"
              strokeWidth="2"
              strokeDasharray="8 6"
              opacity="0.75"
            />
            <rect
              x="18"
              y="-14"
              width="136"
              height="28"
              rx="14"
              fill="#0f172a"
              stroke="#38bdf8"
              strokeWidth="1.5"
            />
            <text
              x="86"
              y="4"
              textAnchor="middle"
              fill="#38bdf8"
              fontSize="11"
              fontWeight="700"
              fontFamily="sans-serif"
            >
              GPS LIVE TRACKING
            </text>
          </g>

          {/* Isometric Road Strip */}
          <polygon points="30,335 450,150 615,220 195,405" fill="#1e293b" opacity="0.9" />
          <line
            x1="115"
            y1="365"
            x2="525"
            y2="185"
            stroke="#94a3b8"
            strokeWidth="4"
            strokeDasharray="18 14"
            opacity="0.6"
          />

          {/* Ground Shadow */}
          <ellipse cx="325" cy="312" rx="220" ry="48" fill="#020617" opacity="0.45" />

          {/* Headlight Light Cones */}
          <polygon points="105,275 15,310 55,345 125,295" fill="url(#headlightBeam)" />
          <polygon points="175,305 85,345 125,378 195,325" fill="url(#headlightBeam)" />

          {/* MAIN 3D BUS BODY */}
          <g filter="url(#busShadow)">
            <polygon
              points="120,145 430,52 545,98 235,195"
              fill="url(#busRoofGrad)"
              stroke="#ca8a04"
              strokeWidth="2"
            />
            <polygon
              points="240,122 300,104 335,118 275,136"
              fill="#f8fafc"
              stroke="#cbd5e1"
              strokeWidth="1.5"
            />
            <polygon
              points="365,84 420,68 452,80 397,96"
              fill="#f8fafc"
              stroke="#cbd5e1"
              strokeWidth="1.5"
            />

            <polygon
              points="235,195 545,98 545,212 235,315"
              fill="url(#busSideGrad)"
              stroke="#ca8a04"
              strokeWidth="2"
            />
            <polygon
              points="102,215 120,145 235,195 235,315 102,262"
              fill="url(#busFrontGrad)"
              stroke="#b45309"
              strokeWidth="2"
            />

            <polygon points="235,246 545,146 545,162 235,262" fill="#0f172a" />
            <polygon points="235,262 545,162 545,169 235,269" fill="#dc2626" />

            <g transform="matrix(0.95, -0.305, 0, 1, 250, 255)">
              <text
                x="0"
                y="0"
                fill="#fde047"
                fontSize="11.5"
                fontWeight="800"
                letterSpacing="1.2"
                fontFamily="sans-serif"
              >
                {schoolName.slice(0, 26).toUpperCase()}
              </text>
            </g>

            <polygon
              points="116,204 128,158 224,200 220,248"
              fill="url(#glassGrad)"
              stroke="#0f172a"
              strokeWidth="2.5"
            />
            <polygon points="134,168 158,178 144,225 124,216" fill="#ffffff" opacity="0.24" />

            <polygon points="135,152 212,185 208,197 131,164" fill="#0f172a" />
            <text
              x="171"
              y="178"
              textAnchor="middle"
              fill="#facc15"
              fontSize="8.5"
              fontWeight="800"
              transform="rotate(23, 171, 178)"
              fontFamily="sans-serif"
            >
              SCHOOL BUS
            </text>

            {[0, 1, 2, 3].map((idx) => {
              const x1 = 252 + idx * 70;
              const x2 = x1 + 56;
              const y1 = 196 - idx * 22;
              const y2 = 178 - idx * 22;
              return (
                <g key={idx}>
                  <polygon
                    points={`${x1},${y1} ${x2},${y2} ${x2},${y2 + 44} ${x1},${y1 + 44}`}
                    fill="url(#glassGrad)"
                    stroke="#0f172a"
                    strokeWidth="2.5"
                  />
                  <circle
                    cx={(x1 + x2) / 2}
                    cy={(y1 + y2) / 2 + 22}
                    r="7"
                    fill="#fde68a"
                    opacity="0.85"
                  />
                  <path
                    d={`M ${(x1 + x2) / 2 - 11} ${(y1 + y2) / 2 + 41} Q ${(x1 + x2) / 2} ${
                      (y1 + y2) / 2 + 29
                    } ${(x1 + x2) / 2 + 11} ${(y1 + y2) / 2 + 41}`}
                    fill="#3b82f6"
                    opacity="0.9"
                  />
                </g>
              );
            })}

            <polygon
              points="122,256 184,282 184,302 122,276"
              fill="#1e293b"
              stroke="#0f172a"
              strokeWidth="2"
            />
            <line x1="126" y1="264" x2="180" y2="287" stroke="#64748b" strokeWidth="2" />
            <line x1="126" y1="270" x2="180" y2="293" stroke="#64748b" strokeWidth="2" />

            <circle cx="112" cy="264" r="8" fill="#fef9c3" stroke="#f59e0b" strokeWidth="2" />
            <circle cx="198" cy="299" r="8" fill="#fef9c3" stroke="#f59e0b" strokeWidth="2" />

            <polygon points="96,266 235,322 235,334 96,278" fill="#0f172a" />

            <line x1="115" y1="185" x2="94" y2="182" stroke="#0f172a" strokeWidth="3" />
            <rect
              x="86"
              y="176"
              width="10"
              height="24"
              rx="4"
              fill="#0f172a"
              stroke="#38bdf8"
              strokeWidth="1.2"
            />

            <g transform="translate(285, 302)">
              <ellipse cx="0" cy="0" rx="26" ry="32" fill="#0f172a" />
              <ellipse cx="4" cy="0" rx="22" ry="28" fill="#1e293b" stroke="#475569" strokeWidth="2" />
              <ellipse cx="5" cy="0" rx="12" ry="16" fill="#cbd5e1" />
              <ellipse cx="6" cy="0" rx="5" ry="7" fill="#0f172a" />
            </g>
            <g transform="translate(475, 240)">
              <ellipse cx="0" cy="0" rx="24" ry="30" fill="#0f172a" />
              <ellipse cx="4" cy="0" rx="20" ry="26" fill="#1e293b" stroke="#475569" strokeWidth="2" />
              <ellipse cx="5" cy="0" rx="11" ry="14" fill="#cbd5e1" />
              <ellipse cx="6" cy="0" rx="5" ry="6" fill="#0f172a" />
            </g>
          </g>
        </svg>
      </div>
    </Tilt3DCard>
  );
}

/**
 * 3D Isometric Feature Icons
 */
export function ThreeDBookIcon() {
  return (
    <svg viewBox="0 0 80 80" width="54" height="54" aria-hidden="true">
      <defs>
        <linearGradient id="b3d" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#60a5fa" />
          <stop offset="100%" stopColor="#1d4ed8" />
        </linearGradient>
      </defs>
      <polygon points="12,24 40,12 68,24 40,36" fill="#93c5fd" />
      <polygon points="12,24 40,36 40,66 12,54" fill="url(#b3d)" />
      <polygon points="68,24 40,36 40,66 68,54" fill="#1e3a8a" />
      <polygon points="20,24 40,16 60,24 40,32" fill="#f8fafc" />
    </svg>
  );
}

export function ThreeDScienceIcon() {
  return (
    <svg viewBox="0 0 80 80" width="54" height="54" aria-hidden="true">
      <circle cx="40" cy="40" r="30" fill="#eff6ff" />
      <ellipse
        cx="40"
        cy="40"
        rx="26"
        ry="10"
        fill="none"
        stroke="#2563eb"
        strokeWidth="3"
        transform="rotate(30 40 40)"
      />
      <ellipse
        cx="40"
        cy="40"
        rx="26"
        ry="10"
        fill="none"
        stroke="#06b6d4"
        strokeWidth="3"
        transform="rotate(-30 40 40)"
      />
      <ellipse
        cx="40"
        cy="40"
        rx="26"
        ry="10"
        fill="none"
        stroke="#4f46e5"
        strokeWidth="3"
        transform="rotate(90 40 40)"
      />
      <circle cx="40" cy="40" r="7" fill="#f59e0b" />
    </svg>
  );
}

export function ThreeDTrophyIcon() {
  return (
    <svg viewBox="0 0 80 80" width="54" height="54" aria-hidden="true">
      <defs>
        <linearGradient id="t3d" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fef08a" />
          <stop offset="50%" stopColor="#f59e0b" />
          <stop offset="100%" stopColor="#b45309" />
        </linearGradient>
      </defs>
      <path d="M24,18 H56 V34 C56,46 48,52 40,52 C32,52 24,46 24,34 Z" fill="url(#t3d)" />
      <path d="M24,22 H15 C15,32 20,38 25,38" fill="none" stroke="#f59e0b" strokeWidth="4" />
      <path d="M56,22 H65 C65,32 60,38 55,38" fill="none" stroke="#d97706" strokeWidth="4" />
      <rect x="36" y="51" width="8" height="12" fill="#d97706" />
      <rect x="26" y="62" width="28" height="7" rx="3" fill="#1e293b" />
    </svg>
  );
}

export function ThreeDShieldIcon() {
  return (
    <svg viewBox="0 0 80 80" width="54" height="54" aria-hidden="true">
      <defs>
        <linearGradient id="s3d" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#34d399" />
          <stop offset="100%" stopColor="#059669" />
        </linearGradient>
      </defs>
      <path d="M40,10 L66,20 V39 C66,55 54,66 40,71 C26,66 14,55 14,39 V20 Z" fill="url(#s3d)" />
      <path
        d="M29,40 L37,48 L52,32"
        fill="none"
        stroke="#ffffff"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
