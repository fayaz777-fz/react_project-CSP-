import mongoose from "mongoose";

const ChallanSchema = new mongoose.Schema(
  {
    vehicleNumber: { type: String, required: true, index: true },
    ownerName: { type: String },
    offense: { type: String, required: true },
    amount: { type: Number, required: true },
    status: { type: String, enum: ["unpaid", "paid", "contested"], default: "unpaid" },
    issuedAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

export default mongoose.models.Challan || mongoose.model("Challan", ChallanSchema);


