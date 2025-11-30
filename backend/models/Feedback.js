import mongoose from "mongoose";

const FeedbackSchema = new mongoose.Schema(
  {
    name: { type: String },
    phone: { type: String },
    location: { type: String },
    message: { type: String, required: true },
    userId: { type: String },
    category: { type: String, enum: ["general", "bug", "feature", "other"], default: "general" },
  },
  { timestamps: true }
);

export default mongoose.models.Feedback || mongoose.model("Feedback", FeedbackSchema);




