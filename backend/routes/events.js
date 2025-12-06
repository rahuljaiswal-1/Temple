import express from 'express';
import Event from '../models/Event.js';
import { protect, authorize } from '../middleware/auth.js';

const router = express.Router();

router.get('/', async (req, res) => {
     try {
          const { temple, startDate, endDate } = req.query;
          const query = { isActive: true };

          if (temple) query.temple = temple;
          if (startDate || endDate) {
               query.date = {};
               if (startDate) query.date.$gte = new Date(startDate);
               if (endDate) query.date.$lte = new Date(endDate);
          }

          const events = await Event.find(query).populate('temple').sort({ date: 1 });
          res.json(events);
     } catch (error) {
          res.status(500).json({ message: error.message });
     }
});

router.get('/:id', async (req, res) => {
     try {
          const event = await Event.findById(req.params.id).populate('temple');
          if (!event) {
               return res.status(404).json({ message: 'Event not found' });
          }
          res.json(event);
     } catch (error) {
          res.status(500).json({ message: error.message });
     }
});

router.post('/', protect, authorize('admin', 'super_admin'), async (req, res) => {
     try {
          const event = await Event.create(req.body);
          res.status(201).json(event);
     } catch (error) {
          res.status(500).json({ message: error.message });
     }
});

router.put('/:id', protect, authorize('admin', 'super_admin'), async (req, res) => {
     try {
          const event = await Event.findByIdAndUpdate(req.params.id, req.body, { new: true });
          res.json(event);
     } catch (error) {
          res.status(500).json({ message: error.message });
     }
});

router.delete('/:id', protect, authorize('admin', 'super_admin'), async (req, res) => {
     try {
          await Event.findByIdAndUpdate(req.params.id, { isActive: false });
          res.json({ message: 'Event deleted' });
     } catch (error) {
          res.status(500).json({ message: error.message });
     }
});

export default router;
