import { Router } from "express";
import { requireAuth } from "../middleware/auth.js";
import mongoose from "mongoose";

const router = Router();

const TrafficReportSchema = new mongoose.Schema(
  {
    location: { type: String, required: true },
    severity: { type: String, enum: ["low", "medium", "high"], required: true },
    description: { type: String },
    reportedBy: { type: String },
  },
  { timestamps: true }
);

const TrafficReport = mongoose.models.TrafficReport || mongoose.model("TrafficReport", TrafficReportSchema);

router.post("/reports", requireAuth, async (req, res) => {
  try {
    const report = await TrafficReport.create(req.body);
    res.status(201).json(report);
  } catch (e) {
    res.status(400).json({ message: e.message });
  }
});

router.get("/reports", requireAuth, async (req, res) => {
  const { location } = req.query;
  const filter = location ? { location } : {};
  const reports = await TrafficReport.find(filter).sort({ createdAt: -1 });
  res.json(reports);
});

export default router;


