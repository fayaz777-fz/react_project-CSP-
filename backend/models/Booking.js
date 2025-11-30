import mongoose from "mongoose";

const BookingSchema = new mongoose.Schema(
  {
    vehicleType: { type: String, required: true },
    model: { type: String },
    price: { type: String },
    location: { type: String },
    userId: { type: String },
    status: { type: String, enum: ["booked", "cancelled", "completed"], default: "booked" },
  },
  { timestamps: true }
);

export default mongoose.models.Booking || mongoose.model("Booking", BookingSchema);


