import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";
import authRouter from "./routes/auth.js";
import challanRouter from "./routes/challan.js";
import crosscheckRouter from "./routes/crosscheck.js";
import trafficRouter from "./routes/traffic.js";
import bookingsRouter from "./routes/bookings.js";
import helpRouter from "./routes/help.js";
import serviceRouter from "./routes/service.js";
import feedbackRouter from "./routes/feedback.js";
import contactRouter from "./routes/contact.js";
import User from "./models/User.js";
import violationsRouter from "./routes/violations.js";
import locationRouter from "./routes/location.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// MongoDB Connection (MongoDB Atlas)
const mongoUri = process.env.MONGODB_URI || process.env.MONGO_URI;

async function connectToDatabase() {
  if (!mongoUri) {
    console.error("MONGODB_URI is not set. Please configure your .env");
    process.exit(1);
  }
  try {
    await mongoose.connect(mongoUri);
    console.log("✅ MongoDB connected");
    // Ensure indexes are in the desired state (e.g., sparse unique on email)
    try {
      await User.syncIndexes();
    } catch (e) {
      console.warn("Index sync warning:", e?.message || e);
    }
  } catch (err) {
    console.error("❌ MongoDB connection error:", err);
    process.exit(1);
  }
}

// Health route
app.get("/api/health", (_req, res) => res.json({ ok: true }));

// Root
app.get("/", (_req, res) => res.send("API running..."));

// Feature routes
app.use("/api/auth", authRouter);
app.use("/api/challan", challanRouter);
app.use("/api/crosscheck", crosscheckRouter);
app.use("/api/traffic", trafficRouter);
app.use("/api/bookings", bookingsRouter);
app.use("/api/help", helpRouter);
app.use("/api/service", serviceRouter);
app.use("/api/feedback", feedbackRouter);
app.use("/api/contact", contactRouter);
app.use("/api/violations", violationsRouter);
app.use("/api/location", locationRouter);

const PORT = process.env.PORT || 5000;

connectToDatabase().then(() => {
  app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
});
