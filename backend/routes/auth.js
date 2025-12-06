import express from 'express';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

const generateToken = (id) => {
     return jwt.sign({ id }, process.env.JWT_SECRET, {
          expiresIn: process.env.JWT_EXPIRE
     });
};

router.post('/register', async (req, res) => {
     try {
          const { name, email, phone, password } = req.body;

          const userExists = await User.findOne({ email });
          if (userExists) {
               return res.status(400).json({ message: 'User already exists' });
          }

          const user = await User.create({ name, email, phone, password });
          const token = generateToken(user._id);

          res.status(201).json({
               token,
               user: {
                    id: user._id,
                    name: user.name,
                    email: user.email,
                    phone: user.phone,
                    role: user.role
               }
          });
     } catch (error) {
          res.status(500).json({ message: error.message });
     }
});

router.post('/login', async (req, res) => {
     try {
          const { email, password } = req.body;

          const user = await User.findOne({ email });
          if (!user || !(await user.comparePassword(password))) {
               return res.status(401).json({ message: 'Invalid credentials' });
          }

          if (!user.isActive) {
               return res.status(401).json({ message: 'Account is inactive' });
          }

          const token = generateToken(user._id);

          res.json({
               token,
               user: {
                    id: user._id,
                    name: user.name,
                    email: user.email,
                    phone: user.phone,
                    role: user.role
               }
          });
     } catch (error) {
          res.status(500).json({ message: error.message });
     }
});

router.get('/me', protect, async (req, res) => {
     res.json({ user: req.user });
});

export default router;
