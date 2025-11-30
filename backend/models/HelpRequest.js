import mongoose from "mongoose";

const HelpRequestSchema = new mongoose.Schema(
  {
    name: { type: String },
    phone: { type: String },
    location: { type: String, required: true },
    details: { type: String, required: true },
    userId: { type: String },
    status: { type: String, enum: ["open", "in_progress", "resolved"], default: "open" },
  },
  { timestamps: true }
);

export default mongoose.models.HelpRequest || mongoose.model("HelpRequest", HelpRequestSchema);


