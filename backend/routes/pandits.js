import express from 'express';
import Pandit from '../models/Pandit.js';
import { protect, authorize, optionalAuth } from '../middleware/auth.js';

const router = express.Router();

// Get all pandits (public)
router.get('/', optionalAuth, async (req, res) => {
     try {
          const { temple, specialization, search } = req.query;
          const query = { isActive: true };

          if (temple) query.temple = temple;
          if (specialization) query.specialization = specialization;
          if (search) {
               query.$or = [
                    { name: { $regex: search, $options: 'i' } },
                    { nameHindi: { $regex: search, $options: 'i' } }
               ];
          }

          const pandits = await Pandit.find(query)
               .populate('temple', 'name nameHindi')
               .sort({ rating: -1, totalBookings: -1 });
          
          res.json(pandits);
     } catch (error) {
          res.status(500).json({ message: error.message });
     }
});

// Get single pandit
router.get('/:id', optionalAuth, async (req, res) => {
     try {
          const pandit = await Pandit.findById(req.params.id)
               .populate('temple', 'name nameHindi');
          
          if (!pandit) {
               return res.status(404).json({ message: 'Pandit not found' });
          }
          
          res.json(pandit);
     } catch (error) {
          res.status(500).json({ message: error.message });
     }
});

// Create pandit (admin only)
router.post('/', protect, authorize('admin', 'super_admin'), async (req, res) => {
     try {
          const pandit = await Pandit.create(req.body);
          res.status(201).json(pandit);
     } catch (error) {
          res.status(500).json({ message: error.message });
     }
});

// Update pandit (admin only)
router.put('/:id', protect, authorize('admin', 'super_admin'), async (req, res) => {
     try {
          const pandit = await Pandit.findByIdAndUpdate(req.params.id, req.body, { new: true });
          if (!pandit) {
               return res.status(404).json({ message: 'Pandit not found' });
          }
          res.json(pandit);
     } catch (error) {
          res.status(500).json({ message: error.message });
     }
});

// Delete pandit (super_admin only)
router.delete('/:id', protect, authorize('super_admin'), async (req, res) => {
     try {
          await Pandit.findByIdAndDelete(req.params.id);
          res.json({ message: 'Pandit deleted successfully' });
     } catch (error) {
          res.status(500).json({ message: error.message });
     }
});

export default router;

