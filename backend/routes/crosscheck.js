import { Router } from "express";
import { requireAuth } from "../middleware/auth.js";
import mongoose from "mongoose";

const router = Router();

// Placeholder: In real life you might hit RTO APIs. Here we fake collections.
const LicenseSchema = new mongoose.Schema({ licenseNumber: String, name: String, validTill: Date });
const RcSchema = new mongoose.Schema({ registrationNumber: String, ownerName: String, vehicleType: String });

const License = mongoose.models.License || mongoose.model("License", LicenseSchema);
const RC = mongoose.models.RC || mongoose.model("RC", RcSchema);

router.get("/license/:licenseNumber", requireAuth, async (req, res) => {
  const doc = await License.findOne({ licenseNumber: req.params.licenseNumber });
  if (!doc) return res.status(404).json({ message: "License not found" });
  res.json(doc);
});

router.get("/rc/:registrationNumber", requireAuth, async (req, res) => {
  const doc = await RC.findOne({ registrationNumber: req.params.registrationNumber });
  if (!doc) return res.status(404).json({ message: "RC not found" });
  res.json(doc);
});

export default router;


