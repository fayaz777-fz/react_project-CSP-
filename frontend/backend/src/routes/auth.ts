import { Router } from 'express';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt';
import mongoose from 'mongoose';

const router = Router();

const UserSchema = new mongoose.Schema({
  name: String,
  phone: { type: String, unique: true },
  age: Number,
  aadhaar: String,
  passwordHash: String,
});
const User = mongoose.models.User || mongoose.model('User', UserSchema);

router.post('/register-or-login', async (req, res) => {
  try {
    const { name, phone, age, aadhaar } = req.body;
    if (!name || !phone || !age || !aadhaar) {
      return res.status(400).json({ message: 'Missing required fields' });
    }
    const derivedPassword = `${phone}-${aadhaar}`;
    const passwordHash = await bcrypt.hash(derivedPassword, 10);
    let user = await User.findOne({ phone });
    if (!user) {
      user = await User.create({ name, phone, age, aadhaar, passwordHash });
    }
    const token = jwt.sign({ sub: user.id, phone: user.phone }, process.env.JWT_SECRET || 'dev', { expiresIn: '7d' });
    return res.json({ token, user: { id: user.id, name: user.name, phone: user.phone, age: user.age, aadhaar: user.aadhaar } });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: 'Internal Server Error' });
  }
});

export default router;



