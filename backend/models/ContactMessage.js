import mongoose from "mongoose";

const ContactMessageSchema = new mongoose.Schema(
  {
    name: { type: String },
    phone: { type: String },
    location: { type: String, required: true },
    message: { type: String, required: true },
    userId: { type: String },
    handled: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export default mongoose.models.ContactMessage || mongoose.model("ContactMessage", ContactMessageSchema);




