import { Router } from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import User from "../models/User.js";

const router = Router();

router.post("/register-or-login", async (req, res) => {
  try {
    const { name, phone, age, aadhaar, email } = req.body;
    if (!phone || !name) return res.status(400).json({ message: "Missing required fields" });

    const derivedPassword = `${phone}-${aadhaar || "nopin"}`;
    const passwordHash = await bcrypt.hash(derivedPassword, 10);

    // Build $set without undefined/empty email to avoid unique null conflicts
    const updateSet = { name, age, aadhaar };
    if (email) {
      // only set email when provided and non-empty
      // @ts-ignore - JS file
      updateSet.email = email;
    }

    // Upsert user by phone
    const user = await User.findOneAndUpdate(
      { phone },
      {
        $setOnInsert: { passwordHash },
        $set: updateSet,
      },
      { new: true, upsert: true }
    );

    const token = jwt.sign({ sub: user.id, phone: user.phone }, process.env.JWT_SECRET || "dev", { expiresIn: "7d" });
    return res.json({ token, user: { id: user.id, name: user.name, phone: user.phone, age: user.age, aadhaar: user.aadhaar, email: user.email } });
  } catch (e) {
    console.error("/api/auth/register-or-login error", e);
    const msg = e?.message || "Internal Server Error";
    return res.status(500).json({ message: msg });
  }
});

router.post("/login", async (req, res) => {
  try {
    const { phone, password } = req.body;
    if (!phone || !password) return res.status(400).json({ message: "Missing phone or password" });
    const user = await User.findOne({ phone });
    if (!user) return res.status(401).json({ message: "Invalid credentials" });
    const ok = await bcrypt.compare(password, user.passwordHash);
    if (!ok) return res.status(401).json({ message: "Invalid credentials" });
    const token = jwt.sign({ sub: user.id, phone: user.phone }, process.env.JWT_SECRET || "dev", { expiresIn: "7d" });
    return res.json({ token, user: { id: user.id, name: user.name, phone: user.phone } });
  } catch (e) {
    console.error("/api/auth/login error", e);
    const msg = e?.message || "Internal Server Error";
    return res.status(500).json({ message: msg });
  }
});

export default router;


