import express from 'express';
import Donation from '../models/Donation.js';
import Payment from '../models/Payment.js';
import { protect, authorize, optionalAuth } from '../middleware/auth.js';
import { generateDonationReceipt } from '../utils/pdfGenerator.js';
import path from 'path';
import fs from 'fs';

const router = express.Router();

router.get('/', protect, async (req, res) => {
     try {
          const { temple, startDate, endDate } = req.query;
          const query = {};

          // If user is not admin/super_admin, only show their own donations
          if (req.user.role === 'user') {
               query.$or = [
                    { user: req.user._id },
                    { email: req.user.email } // Also show donations made with their email
               ];
          }

          if (temple) query.temple = temple;
          if (startDate || endDate) {
               query.createdAt = {};
               if (startDate) query.createdAt.$gte = new Date(startDate);
               if (endDate) query.createdAt.$lte = new Date(endDate);
          }

          const donations = await Donation.find(query)
               .populate('temple')
               .populate('user', 'name email phone')
               .sort({ createdAt: -1 });
          res.json(donations);
     } catch (error) {
          res.status(500).json({ message: error.message });
     }
});

// Get single donation by ID (for receipt)
router.get('/:id', protect, async (req, res) => {
     try {
          const donation = await Donation.findById(req.params.id)
               .populate('temple')
               .populate('user', 'name email phone');

          if (!donation) {
               return res.status(404).json({ message: 'Donation not found' });
          }

          // Authorize: User can only view their own donation, admins can view any
          if (req.user.role === 'user' && donation.user && donation.user._id.toString() !== req.user._id.toString()) {
               return res.status(403).json({ message: 'Access denied' });
          }

          const payment = await Payment.findOne({ donation: donation._id });
          res.json({ donation, payment });
     } catch (error) {
          res.status(500).json({ message: error.message });
     }
});

router.post('/', optionalAuth, async (req, res) => {
     try {
          const donation = await Donation.create({
               ...req.body,
               user: req.user?._id
          });
          res.status(201).json(donation);
     } catch (error) {
          res.status(500).json({ message: error.message });
     }
});

// Generate donation receipt PDF
router.get('/:id/receipt', protect, async (req, res) => {
     try {
          const donation = await Donation.findById(req.params.id)
               .populate('temple')
               .populate('user', 'name email phone');

          if (!donation) {
               return res.status(404).json({ message: 'Donation not found' });
          }

          // Authorize: User can only view their own donation receipt
          if (req.user.role === 'user' && donation.user && donation.user._id.toString() !== req.user._id.toString()) {
               return res.status(403).json({ message: 'Access denied' });
          }

          const payment = await Payment.findOne({ donation: donation._id });
          
          const filepath = await generateDonationReceipt(donation, payment, donation.temple);
          
          res.download(filepath, `donation_receipt_${donation._id}.pdf`, (err) => {
               if (err) {
                    console.error('Error sending file:', err);
                    res.status(500).json({ message: 'Error generating receipt' });
               }
               // Optionally delete file after sending
               // fs.unlinkSync(filepath);
          });
     } catch (error) {
          res.status(500).json({ message: error.message });
     }
});

export default router;
