const jwt = require("jsonwebtoken");

const SESSION_TIMEOUT_MS = 5 * 60 * 1000; // 5 minutes inactivity limit

const setAuthCookie = (res, token) => {
  // No maxAge/expires -> Browser Session Cookie (automatically cleared when browser/tab session closes)
  res.cookie("school_token", token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
  });
};

const protect = (req, res, next) => {
  let token = req.cookies?.school_token;

  if (!token && req.headers.authorization && req.headers.authorization.startsWith("Bearer ")) {
    token = req.headers.authorization.split(" ")[1];
  }

  if (!token) {
    return res.status(401).json({ message: "Session expired ya logout ho chuka hai. Dobara login karein." });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;

    // Sliding 5-minute window while user is active
    const refreshedToken = jwt.sign(
      { id: decoded.id, role: decoded.role, name: decoded.name },
      process.env.JWT_SECRET,
      { expiresIn: "5m" }
    );
    setAuthCookie(res, refreshedToken);

    next();
  } catch (err) {
    res.clearCookie("school_token");
    return res.status(401).json({ message: "Session expired (5 min inactivity). Please login again." });
  }
};

const adminOnly = (req, res, next) => {
  if (req.user && req.user.role === "admin") {
    return next();
  }
  return res.status(403).json({ message: "Forbidden: Sirf Admin ko permission hai" });
};

const teacherOrAdmin = (req, res, next) => {
  if (req.user && (req.user.role === "teacher" || req.user.role === "admin")) {
    return next();
  }
  return res.status(403).json({ message: "Forbidden: Teacher ya Admin access zaroori hai" });
};

module.exports = { protect, adminOnly, teacherOrAdmin, setAuthCookie, SESSION_TIMEOUT_MS };
