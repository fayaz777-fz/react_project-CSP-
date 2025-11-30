import { Router } from "express";
import Violation from "../models/Violation.js";
import { requireAuth } from "../middleware/auth.js";

const router = Router();

router.post("/", requireAuth, async (req, res) => {
  try {
    const { vehicleNumber, type, color, violation, location, time, camera } = req.body;
    if (!vehicleNumber || !violation || !location || !type) {
      return res.status(400).json({ message: "Missing required fields" });
    }
    const doc = await Violation.create({ vehicleNumber, type, color, violation, location, time, camera, reportedBy: req.user.sub });
    return res.status(201).json(doc);
  } catch (e) {
    console.error("/api/violations error", e);
    return res.status(400).json({ message: e.message || 'Failed to create violation' });
  }
});

export default router;


