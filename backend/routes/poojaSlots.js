import express from 'express';
import PoojaSlot from '../models/PoojaSlot.js';
import { protect, authorize, optionalAuth } from '../middleware/auth.js';

const router = express.Router();

// Get all available slots (public)
router.get('/', optionalAuth, async (req, res) => {
     try {
          const { temple, poojaType, date, startDate, endDate } = req.query;
          const query = { isAvailable: true };

          if (temple) query.temple = temple;
          if (poojaType) query.poojaType = poojaType;
          
          if (date) {
               const selectedDate = new Date(date);
               selectedDate.setHours(0, 0, 0, 0);
               const nextDay = new Date(selectedDate);
               nextDay.setDate(nextDay.getDate() + 1);
               query.date = { $gte: selectedDate, $lt: nextDay };
          } else if (startDate || endDate) {
               query.date = {};
               if (startDate) query.date.$gte = new Date(startDate);
               if (endDate) {
                    const end = new Date(endDate);
                    end.setHours(23, 59, 59, 999);
                    query.date.$lte = end;
               }
          } else {
               // Default to today and future
               query.date = { $gte: new Date() };
          }

          const slots = await PoojaSlot.find(query)
               .populate('temple', 'name nameHindi')
               .populate('pandit', 'name nameHindi photo')
               .sort({ date: 1, startTime: 1 });
          
          res.json(slots);
     } catch (error) {
          res.status(500).json({ message: error.message });
     }
});

// Get single slot
router.get('/:id', optionalAuth, async (req, res) => {
     try {
          const slot = await PoojaSlot.findById(req.params.id)
               .populate('temple', 'name nameHindi')
               .populate('pandit', 'name nameHindi photo specialization');
          
          if (!slot) {
               return res.status(404).json({ message: 'Slot not found' });
          }
          
          res.json(slot);
     } catch (error) {
          res.status(500).json({ message: error.message });
     }
});

// Create slot (admin only)
router.post('/', protect, authorize('admin', 'super_admin'), async (req, res) => {
     try {
          const slot = await PoojaSlot.create(req.body);
          res.status(201).json(slot);
     } catch (error) {
          res.status(500).json({ message: error.message });
     }
});

// Update slot (admin only)
router.put('/:id', protect, authorize('admin', 'super_admin'), async (req, res) => {
     try {
          const slot = await PoojaSlot.findByIdAndUpdate(req.params.id, req.body, { new: true });
          if (!slot) {
               return res.status(404).json({ message: 'Slot not found' });
          }
          res.json(slot);
     } catch (error) {
          res.status(500).json({ message: error.message });
     }
});

// Delete slot (super_admin only)
router.delete('/:id', protect, authorize('super_admin'), async (req, res) => {
     try {
          await PoojaSlot.findByIdAndDelete(req.params.id);
          res.json({ message: 'Slot deleted successfully' });
     } catch (error) {
          res.status(500).json({ message: error.message });
     }
});

export default router;

