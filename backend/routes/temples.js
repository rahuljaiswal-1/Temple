import express from 'express';
import Temple from '../models/Temple.js';
import { protect, authorize } from '../middleware/auth.js';

const router = express.Router();

router.get('/', async (req, res) => {
     try {
          const temples = await Temple.find({ isActive: true });
          res.json(temples);
     } catch (error) {
          res.status(500).json({ message: error.message });
     }
});

router.get('/:id', async (req, res) => {
     try {
          const temple = await Temple.findById(req.params.id);
          if (!temple) {
               return res.status(404).json({ message: 'Temple not found' });
          }
          res.json(temple);
     } catch (error) {
          res.status(500).json({ message: error.message });
     }
});

router.post('/', protect, authorize('admin', 'super_admin'), async (req, res) => {
     try {
          const temple = await Temple.create(req.body);
          res.status(201).json(temple);
     } catch (error) {
          res.status(500).json({ message: error.message });
     }
});

router.put('/:id', protect, authorize('admin', 'super_admin'), async (req, res) => {
     try {
          const temple = await Temple.findByIdAndUpdate(req.params.id, req.body, { new: true });
          res.json(temple);
     } catch (error) {
          res.status(500).json({ message: error.message });
     }
});

export default router;
