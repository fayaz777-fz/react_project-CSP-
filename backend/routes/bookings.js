import { Router } from "express";
import { requireAuth } from "../middleware/auth.js";
import Booking from "../models/Booking.js";

const router = Router();

// Create booking
router.post("/", requireAuth, async (req, res) => {
  try {
    const booking = await Booking.create({ ...req.body, userId: req.user.sub });
    res.status(201).json(booking);
  } catch (e) {
    res.status(400).json({ message: e.message });
  }
});

// List user bookings
router.get("/mine", requireAuth, async (req, res) => {
  const items = await Booking.find({ userId: req.user.sub }).sort({ createdAt: -1 });
  res.json(items);
});

export default router;


