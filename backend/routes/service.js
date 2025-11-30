import { Router } from "express";
import ServiceRequest from "../models/ServiceRequest.js";
import { requireAuth } from "../middleware/auth.js";

const router = Router();

router.post("/", async (req, res) => {
  try {
    const { name, phone, location, details } = req.body;
    if (!location || !details) return res.status(400).json({ message: "Missing fields" });
    let userId = undefined;
    try {
      requireAuth(req, res, () => {});
      if (req.user?.sub) userId = req.user.sub;
    } catch {}
    const doc = await ServiceRequest.create({ name, phone, location, details, userId });
    res.status(201).json(doc);
  } catch (e) {
    res.status(400).json({ message: e.message || 'Failed to create service request' });
  }
});

export default router;




