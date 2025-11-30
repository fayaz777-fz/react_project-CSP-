import express from "express";
const router = express.Router();

// Example GET route
router.get("/", (req, res) => {
  res.json({ message: "📍 Location API is working!" });
});

// Example POST route
router.post("/", (req, res) => {
  const { latitude, longitude } = req.body;
  if (!latitude || !longitude) {
    return res.status(400).json({ error: "Latitude and Longitude are required" });
  }
  res.json({ success: true, data: { latitude, longitude } });
});

export default router;
