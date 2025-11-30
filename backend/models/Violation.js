import mongoose from "mongoose";

const ViolationSchema = new mongoose.Schema(
  {
    vehicleNumber: { type: String, required: true, index: true },
    type: { type: String, required: true },
    color: { type: String },
    violation: { type: String, required: true },
    location: { type: String, required: true },
    time: { type: Date, default: Date.now },
    camera: { type: String },
    reportedBy: { type: String },
  },
  { timestamps: true }
);

export default mongoose.models.Violation || mongoose.model("Violation", ViolationSchema);


