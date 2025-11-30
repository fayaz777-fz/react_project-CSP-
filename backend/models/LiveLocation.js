import mongoose from "mongoose";

const LiveLocationSchema = new mongoose.Schema(
  {
    userId: { type: String, required: true, unique: true, index: true },
    coords: {
      lat: { type: Number, required: true },
      lng: { type: Number, required: true },
      accuracy: { type: Number },
      heading: { type: Number },
      speed: { type: Number },
      altitude: { type: Number },
      altitudeAccuracy: { type: Number }
    },
    place: { type: String },
    pincode: { type: String },
    timestamp: { type: Date, default: Date.now }
  },
  { timestamps: true }
);

export default mongoose.models.LiveLocation || mongoose.model("LiveLocation", LiveLocationSchema);


