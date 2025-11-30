import { Router } from "express";
import HelpRequest from "../models/HelpRequest.js";
import { requireAuth } from "../middleware/auth.js";

const router = Router();

router.post("/", async (req, res) => {
  try {
    const { name, phone, location, details } = req.body;
    if (!location || !details) return res.status(400).json({ message: "Missing fields" });
    let userId = undefined;
    try {
      // Optional: attach user if provided via Authorization header
      requireAuth(req, res, () => {});
      if (req.user?.sub) userId = req.user.sub;
    } catch {}
    const doc = await HelpRequest.create({ name, phone, location, details, userId });
    res.status(201).json(doc);
  } catch (e) {
    console.error("/api/help error", e);
    res.status(400).json({ message: e.message || 'Failed to create help request' });
  }
});

export default router;


