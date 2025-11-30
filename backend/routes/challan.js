import { Router } from "express";
import { requireAuth } from "../middleware/auth.js";
import Challan from "../models/Challan.js";

const router = Router();

// Create challan
router.post("/", requireAuth, async (req, res) => {
  try {
    const challan = await Challan.create(req.body);
    res.status(201).json(challan);
  } catch (e) {
    res.status(400).json({ message: e.message });
  }
});

// List challans by vehicle
router.get("/vehicle/:vehicleNumber", requireAuth, async (req, res) => {
  const items = await Challan.find({ vehicleNumber: req.params.vehicleNumber }).sort({ createdAt: -1 });
  res.json(items);
});

// Pay challan
router.post("/:id/pay", requireAuth, async (req, res) => {
  const updated = await Challan.findByIdAndUpdate(req.params.id, { status: "paid" }, { new: true });
  if (!updated) return res.status(404).json({ message: "Not found" });
  res.json(updated);
});

export default router;


