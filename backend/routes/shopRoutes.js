const express = require("express");
const router = express.Router();
const Shop = require("../models/Shop");
const { authMiddleware, adminMiddleware } = require("../middleware/auth");

// GET all shops
router.get("/", async (req, res) => {
  try {
    const shops = await Shop.find();
    res.json(shops);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST /api/shops/uploads
router.post("/uploads", async (req, res) => {
  try {
    const { name, latitude, longitude, description } = req.body;

    // Basic validation
    if (!name || !latitude || !longitude) {
      return res.status(400).json({
        message: "Name, latitude, and longitude are required",
      });
    }

    const newShop = new Shop({
      name,
      latitude,
      longitude,
      description,
    });

    const savedShop = await newShop.save();

    res.status(201).json(savedShop);
  } catch (error) {
    console.error("Add shop error:", error);
    res.status(500).json({
      message: "Failed to add shop",
    });
  }
});

// POST new shop (Admin only)
router.post("/admin", authMiddleware, adminMiddleware, async (req, res) => {
  const { name, latitude, longitude, description } = req.body;
  try {
    const shop = new Shop({
      name,
      latitude,
      longitude,
      description,
      createdBy: req.user._id,
    });
    await shop.save();
    res.json(shop);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

module.exports = router;
