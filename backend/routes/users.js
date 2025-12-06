import express from 'express';
import User from '../models/User.js';
import { protect, authorize } from '../middleware/auth.js';

const router = express.Router();

// Get all users (super admin only)
router.get('/', protect, authorize('super_admin'), async (req, res) => {
     try {
          const { role, isActive, search } = req.query;
          const query = {};

          if (role) query.role = role;
          if (isActive !== undefined) query.isActive = isActive === 'true';
          if (search) {
               query.$or = [
                    { name: { $regex: search, $options: 'i' } },
                    { email: { $regex: search, $options: 'i' } },
                    { phone: { $regex: search, $options: 'i' } }
               ];
          }

          const users = await User.find(query)
               .select('-password')
               .populate('templeAccess', 'name')
               .sort({ createdAt: -1 });

          res.json(users);
     } catch (error) {
          res.status(500).json({ message: error.message });
     }
});

// Get single user
router.get('/:id', protect, authorize('super_admin'), async (req, res) => {
     try {
          const user = await User.findById(req.params.id)
               .select('-password')
               .populate('templeAccess', 'name');

          if (!user) {
               return res.status(404).json({ message: 'User not found' });
          }

          res.json(user);
     } catch (error) {
          res.status(500).json({ message: error.message });
     }
});

// Create user (super admin only)
router.post('/', protect, authorize('super_admin'), async (req, res) => {
     try {
          const { name, email, phone, password, role, templeAccess, isActive } = req.body;

          const userExists = await User.findOne({ email });
          if (userExists) {
               return res.status(400).json({ message: 'User already exists' });
          }

          const user = await User.create({
               name,
               email,
               phone,
               password,
               role: role || 'user',
               templeAccess: templeAccess || [],
               isActive: isActive !== undefined ? isActive : true
          });

          const userResponse = await User.findById(user._id)
               .select('-password')
               .populate('templeAccess', 'name');

          res.status(201).json(userResponse);
     } catch (error) {
          res.status(500).json({ message: error.message });
     }
});

// Update user
router.put('/:id', protect, authorize('super_admin'), async (req, res) => {
     try {
          const { name, email, phone, role, templeAccess, isActive } = req.body;
          const updateData = {};

          if (name) updateData.name = name;
          if (email) updateData.email = email;
          if (phone) updateData.phone = phone;
          if (role) updateData.role = role;
          if (templeAccess !== undefined) updateData.templeAccess = templeAccess;
          if (isActive !== undefined) updateData.isActive = isActive;

          const user = await User.findByIdAndUpdate(req.params.id, updateData, { new: true })
               .select('-password')
               .populate('templeAccess', 'name');

          if (!user) {
               return res.status(404).json({ message: 'User not found' });
          }

          res.json(user);
     } catch (error) {
          res.status(500).json({ message: error.message });
     }
});

// Update user password
router.put('/:id/password', protect, authorize('super_admin'), async (req, res) => {
     try {
          const { password } = req.body;
          const user = await User.findById(req.params.id);

          if (!user) {
               return res.status(404).json({ message: 'User not found' });
          }

          user.password = password;
          await user.save();

          res.json({ message: 'Password updated successfully' });
     } catch (error) {
          res.status(500).json({ message: error.message });
     }
});

// Delete user (soft delete - set isActive to false)
router.delete('/:id', protect, authorize('super_admin'), async (req, res) => {
     try {
          const user = await User.findByIdAndUpdate(
               req.params.id,
               { isActive: false },
               { new: true }
          );

          if (!user) {
               return res.status(404).json({ message: 'User not found' });
          }

          res.json({ message: 'User deactivated successfully' });
     } catch (error) {
          res.status(500).json({ message: error.message });
     }
});

// Get user statistics
router.get('/stats/overview', protect, authorize('super_admin'), async (req, res) => {
     try {
          const totalUsers = await User.countDocuments();
          const activeUsers = await User.countDocuments({ isActive: true });
          const admins = await User.countDocuments({ role: 'admin' });
          const superAdmins = await User.countDocuments({ role: 'super_admin' });
          const regularUsers = await User.countDocuments({ role: 'user' });

          res.json({
               totalUsers,
               activeUsers,
               inactiveUsers: totalUsers - activeUsers,
               admins,
               superAdmins,
               regularUsers
          });
     } catch (error) {
          res.status(500).json({ message: error.message });
     }
});

export default router;

