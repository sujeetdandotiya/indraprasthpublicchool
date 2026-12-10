const express = require("express");
const Notification = require("../models/Notification");
const { protect, adminOnly } = require("../middleware/auth");

const router = express.Router();

// GET /api/notifications (Public)
router.get("/", async (req, res) => {
  try {
    const filter = req.query.all === "true" ? {} : { isActive: true };
    const notices = await Notification.find(filter).sort({ createdAt: -1 });
    res.json(notices);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST /api/notifications (Admin only)
router.post("/", protect, adminOnly, async (req, res) => {
  try {
    const { title, message, isPopup, isActive } = req.body;
    if (!title || !message) {
      return res.status(400).json({ message: "Title aur Message zaroori hain" });
    }
    const notice = await Notification.create({
      title,
      message,
      isPopup: isPopup !== undefined ? isPopup : true,
      isActive: isActive !== undefined ? isActive : true,
    });
    res.status(201).json(notice);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// PUT /api/notifications/:id (Admin only - Edit Notice)
router.put("/:id", protect, adminOnly, async (req, res) => {
  try {
    const notice = await Notification.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!notice) return res.status(404).json({ message: "Notification not found" });
    res.json(notice);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// DELETE /api/notifications/:id (Admin only)
router.delete("/:id", protect, adminOnly, async (req, res) => {
  try {
    const notice = await Notification.findByIdAndDelete(req.params.id);
    if (!notice) return res.status(404).json({ message: "Notification not found" });
    res.json({ message: "Notification deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
