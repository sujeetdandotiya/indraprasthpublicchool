const express = require("express");
const SiteSettings = require("../models/SiteSettings");
const { protect, adminOnly } = require("../middleware/auth");
const upload = require("../middleware/upload");
const { uploadToCloudinary } = require("../config/cloudinary");

const router = express.Router();

const getOrCreateSettings = async () => {
  let settings = await SiteSettings.findOne();
  if (!settings) {
    settings = await SiteSettings.create({});
  }
  return settings;
};

// GET /api/settings (Public)
router.get("/", async (req, res) => {
  try {
    const settings = await getOrCreateSettings();
    res.json(settings);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// PUT /api/settings (Admin only - Update School Name, Address, Logo on Cloudinary, etc.)
router.put("/", protect, adminOnly, upload.single("logo"), async (req, res) => {
  try {
    const settings = await getOrCreateSettings();
    const {
      schoolName,
      tagline,
      affiliation,
      address,
      phone,
      email,
      principalName,
      logoUrl,
      removeLogo,
    } = req.body;

    if (schoolName !== undefined) settings.schoolName = schoolName;
    if (tagline !== undefined) settings.tagline = tagline;
    if (affiliation !== undefined) settings.affiliation = affiliation;
    if (address !== undefined) settings.address = address;
    if (phone !== undefined) settings.phone = phone;
    if (email !== undefined) settings.email = email;
    if (principalName !== undefined) settings.principalName = principalName;

    if (removeLogo === "true") {
      settings.logoUrl = "";
    } else if (req.file) {
      const uploaded = await uploadToCloudinary(req.file.buffer, "indraprasth_school/branding");
      settings.logoUrl = uploaded.url;
    } else if (logoUrl !== undefined && logoUrl.trim() !== "") {
      settings.logoUrl = logoUrl.trim();
    }

    await settings.save();
    res.json(settings);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST /api/settings/hero (Admin only - Upload Home Page Background Image to Cloudinary)
router.post("/hero", protect, adminOnly, upload.single("image"), async (req, res) => {
  try {
    const settings = await getOrCreateSettings();
    const { title, subtitle, badge, imageUrl } = req.body;

    let finalUrl = imageUrl || "";
    if (req.file) {
      const uploaded = await uploadToCloudinary(req.file.buffer, "indraprasth_school/hero");
      finalUrl = uploaded.url;
    }

    if (!finalUrl) {
      return res.status(400).json({ message: "Home page background image ya URL zaroori hai" });
    }

    settings.heroSlides.push({
      title: title || `Welcome to ${settings.schoolName}`,
      subtitle: subtitle || settings.tagline,
      badge: badge || "Admissions Open 2026–27",
      imageUrl: finalUrl,
    });

    await settings.save();
    res.status(201).json(settings);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// PUT /api/settings/hero/:slideId (Admin only - Edit Home Page Background Slide)
router.put("/hero/:slideId", protect, adminOnly, upload.single("image"), async (req, res) => {
  try {
    const settings = await getOrCreateSettings();
    const slide = settings.heroSlides.id(req.params.slideId);
    if (!slide) return res.status(404).json({ message: "Slide not found" });

    const { title, subtitle, badge, imageUrl } = req.body;
    if (title !== undefined) slide.title = title;
    if (subtitle !== undefined) slide.subtitle = subtitle;
    if (badge !== undefined) slide.badge = badge;

    if (req.file) {
      const uploaded = await uploadToCloudinary(req.file.buffer, "indraprasth_school/hero");
      slide.imageUrl = uploaded.url;
    } else if (imageUrl && imageUrl.trim() !== "") {
      slide.imageUrl = imageUrl.trim();
    }

    await settings.save();
    res.json(settings);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// DELETE /api/settings/hero/:slideId (Admin only - Delete Home Page Background Slide)
router.delete("/hero/:slideId", protect, adminOnly, async (req, res) => {
  try {
    const settings = await getOrCreateSettings();
    settings.heroSlides = settings.heroSlides.filter(
      (s) => String(s._id) !== String(req.params.slideId)
    );
    await settings.save();
    res.json(settings);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
