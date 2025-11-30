import { Router } from "express";
import ContactMessage from "../models/ContactMessage.js";
import { requireAuth } from "../middleware/auth.js";

const router = Router();

router.post("/", async (req, res) => {
  try {
    const { name, phone, location, message } = req.body;
    if (!location || !message) return res.status(400).json({ message: "Missing fields" });
    let userId = undefined;
    try {
      requireAuth(req, res, () => {});
      if (req.user?.sub) userId = req.user.sub;
    } catch {}
    const doc = await ContactMessage.create({ name, phone, location, message, userId });
    res.status(201).json(doc);
  } catch (e) {
    res.status(400).json({ message: e.message || 'Failed to send message' });
  }
});

export default router;




