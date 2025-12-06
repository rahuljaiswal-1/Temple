import express from 'express';
import Ashram from '../models/Ashram.js';
import { protect, authorize, optionalAuth } from '../middleware/auth.js';

const router = express.Router();

// Get all ashrams (public)
router.get('/', optionalAuth, async (req, res) => {
     try {
          const { search } = req.query;
          const query = { isActive: true };

          if (search) {
               query.$or = [
                    { name: { $regex: search, $options: 'i' } },
                    { nameHindi: { $regex: search, $options: 'i' } },
                    { description: { $regex: search, $options: 'i' } }
               ];
          }

          const ashrams = await Ashram.find(query).sort({ createdAt: -1 });
          res.json(ashrams);
     } catch (error) {
          res.status(500).json({ message: error.message });
     }
});

// Get single ashram by ID or slug
router.get('/:id', optionalAuth, async (req, res) => {
     try {
          const ashram = await Ashram.findById(req.params.id);
          
          if (!ashram) {
               return res.status(404).json({ message: 'Ashram not found' });
          }
          
          res.json(ashram);
     } catch (error) {
          res.status(500).json({ message: error.message });
     }
});

// Create ashram (admin only)
router.post('/', protect, authorize('admin', 'super_admin'), async (req, res) => {
     try {
          const ashram = await Ashram.create(req.body);
          res.status(201).json(ashram);
     } catch (error) {
          res.status(500).json({ message: error.message });
     }
});

// Update ashram (admin only)
router.put('/:id', protect, authorize('admin', 'super_admin'), async (req, res) => {
     try {
          const ashram = await Ashram.findByIdAndUpdate(req.params.id, req.body, { new: true });
          if (!ashram) {
               return res.status(404).json({ message: 'Ashram not found' });
          }
          res.json(ashram);
     } catch (error) {
          res.status(500).json({ message: error.message });
     }
});

// Delete ashram (super_admin only)
router.delete('/:id', protect, authorize('super_admin'), async (req, res) => {
     try {
          await Ashram.findByIdAndDelete(req.params.id);
          res.json({ message: 'Ashram deleted successfully' });
     } catch (error) {
          res.status(500).json({ message: error.message });
     }
});

export default router;

