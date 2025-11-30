import { Router } from "express";
import Feedback from "../models/Feedback.js";
import { requireAuth } from "../middleware/auth.js";

const router = Router();

router.post("/", async (req, res) => {
  try {
    const { name, phone, location, message, category } = req.body;
    if (!message) return res.status(400).json({ message: "Message is required" });
    let userId = undefined;
    try {
      requireAuth(req, res, () => {});
      if (req.user?.sub) userId = req.user.sub;
    } catch {}
    const doc = await Feedback.create({ name, phone, location, message, category, userId });
    res.status(201).json(doc);
  } catch (e) {
    res.status(400).json({ message: e.message || 'Failed to send feedback' });
  }
});

export default router;




