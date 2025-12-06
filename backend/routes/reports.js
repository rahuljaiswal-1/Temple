import express from 'express';
import { createObjectCsvWriter } from 'csv-writer';
import Payment from '../models/Payment.js';
import Booking from '../models/Booking.js';
import Donation from '../models/Donation.js';
import { protect, authorize } from '../middleware/auth.js';
import path from 'path';

const router = express.Router();

router.get('/bookings', protect, authorize('admin', 'super_admin'), async (req, res) => {
     try {
          const { startDate, endDate, temple } = req.query;
          const query = {};

          if (temple) query.temple = temple;
          if (startDate || endDate) {
               query.createdAt = {};
               if (startDate) {
                    const start = new Date(startDate);
                    start.setHours(0, 0, 0, 0);
                    query.createdAt.$gte = start;
               }
               if (endDate) {
                    const end = new Date(endDate);
                    end.setHours(23, 59, 59, 999);
                    query.createdAt.$lte = end;
               }
          }

          const bookings = await Booking.find(query)
               .populate('event', 'title')
               .populate('temple', 'name')
               .populate('user', 'name email phone');

          res.json({
               total: bookings.length,
               totalAmount: bookings.reduce((sum, b) => sum + b.amount, 0),
               bookings
          });
     } catch (error) {
          res.status(500).json({ message: error.message });
     }
});

router.get('/payments', protect, authorize('admin', 'super_admin'), async (req, res) => {
     try {
          const { startDate, endDate, temple, reconciled } = req.query;
          const query = {};

          if (temple) query.temple = temple;
          if (reconciled !== undefined) query.reconciled = reconciled === 'true';
          if (startDate || endDate) {
               query.createdAt = {};
               if (startDate) {
                    const start = new Date(startDate);
                    start.setHours(0, 0, 0, 0);
                    query.createdAt.$gte = start;
               }
               if (endDate) {
                    const end = new Date(endDate);
                    end.setHours(23, 59, 59, 999);
                    query.createdAt.$lte = end;
               }
          }

          const payments = await Payment.find(query)
               .populate('temple', 'name')
               .populate('user', 'name email')
               .populate('donation', 'donorName email phone amount')
               .sort({ createdAt: -1 }); // Sort by date, newest first

          res.json({
               total: payments.length,
               totalAmount: payments.reduce((sum, p) => sum + p.amount, 0),
               payments
          });
     } catch (error) {
          res.status(500).json({ message: error.message });
     }
});

router.post('/export/bookings', protect, authorize('admin', 'super_admin'), async (req, res) => {
     try {
          const { startDate, endDate, temple } = req.body.query || {};
          const query = {};

          if (temple) query.temple = temple;
          if (startDate || endDate) {
               query.createdAt = {};
               if (startDate) {
                    const start = new Date(startDate);
                    start.setHours(0, 0, 0, 0);
                    query.createdAt.$gte = start;
               }
               if (endDate) {
                    const end = new Date(endDate);
                    end.setHours(23, 59, 59, 999);
                    query.createdAt.$lte = end;
               }
          }

          const bookings = await Booking.find(query)
               .populate('event', 'title')
               .populate('temple', 'name')
               .populate('user', 'name email phone')
               .sort({ createdAt: -1 });

          // Create CSV content manually for better Excel compatibility
          const headers = [
               'ID',
               'User Name',
               'Email',
               'Phone',
               'Temple',
               'Event',
               'Attendees',
               'Amount (₹)',
               'Status',
               'Payment Status',
               'Date'
          ];

          const rows = bookings.map(b => [
               b._id.toString(),
               b.user?.name || 'N/A',
               b.user?.email || 'N/A',
               b.user?.phone || 'N/A',
               b.temple?.name || 'N/A',
               b.event?.title || 'N/A',
               b.attendees || 0,
               b.amount || 0,
               b.status || 'N/A',
               b.paymentStatus || 'N/A',
               new Date(b.createdAt).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })
          ]);

          // Create CSV with BOM for Excel UTF-8 support
          const csvContent = [
               '\ufeff', // BOM for Excel UTF-8
               headers.join(','),
               ...rows.map(row => row.map(cell => {
                    // Escape commas and quotes in cells
                    const cellStr = String(cell || '');
                    if (cellStr.includes(',') || cellStr.includes('"') || cellStr.includes('\n')) {
                         return `"${cellStr.replace(/"/g, '""')}"`;
                    }
                    return cellStr;
               }).join(','))
          ].join('\n');

          // Set headers for proper download
          res.setHeader('Content-Type', 'text/csv; charset=utf-8');
          res.setHeader('Content-Disposition', `attachment; filename="booking_summary_${new Date().toISOString().split('T')[0]}.csv"`);
          res.send(csvContent);
     } catch (error) {
          res.status(500).json({ message: error.message });
     }
});

router.post('/export/payments', protect, authorize('admin', 'super_admin'), async (req, res) => {
     try {
          const { startDate, endDate, temple, reconciled } = req.body.query || {};
          const query = {};

          if (temple) query.temple = temple;
          if (reconciled !== undefined) query.reconciled = reconciled === 'true';
          if (startDate || endDate) {
               query.createdAt = {};
               if (startDate) {
                    const start = new Date(startDate);
                    start.setHours(0, 0, 0, 0);
                    query.createdAt.$gte = start;
               }
               if (endDate) {
                    const end = new Date(endDate);
                    end.setHours(23, 59, 59, 999);
                    query.createdAt.$lte = end;
               }
          }

          const payments = await Payment.find(query)
               .populate('temple', 'name')
               .populate('user', 'name email')
               .populate('donation', 'donorName email phone amount')
               .populate('booking', 'attendees')
               .sort({ createdAt: -1 });

          // Create CSV content manually for better Excel compatibility
          const headers = [
               'Payment ID',
               'Date',
               'Temple',
               'Amount (₹)',
               'Status',
               'Payment Method',
               'Razorpay Order ID',
               'Razorpay Payment ID',
               'User Name',
               'User Email',
               'Donor Name',
               'Donor Email',
               'Donor Phone',
               'Donation Amount',
               'Booking Attendees',
               'Reconciled'
          ];

          const rows = payments.map(p => [
               p._id.toString(),
               new Date(p.createdAt).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }),
               p.temple?.name || 'N/A',
               p.amount || 0,
               p.status || 'N/A',
               p.method || 'N/A',
               p.razorpayOrderId || 'N/A',
               p.razorpayPaymentId || 'N/A',
               p.user?.name || 'N/A',
               p.user?.email || 'N/A',
               p.donation?.donorName || 'N/A',
               p.donation?.email || 'N/A',
               p.donation?.phone || 'N/A',
               p.donation?.amount || 'N/A',
               p.booking?.attendees || 'N/A',
               p.reconciled ? 'Yes' : 'No'
          ]);

          // Create CSV with BOM for Excel UTF-8 support
          const csvContent = [
               '\ufeff', // BOM for Excel UTF-8
               headers.join(','),
               ...rows.map(row => row.map(cell => {
                    // Escape commas and quotes in cells
                    const cellStr = String(cell || '');
                    if (cellStr.includes(',') || cellStr.includes('"') || cellStr.includes('\n')) {
                         return `"${cellStr.replace(/"/g, '""')}"`;
                    }
                    return cellStr;
               }).join(','))
          ].join('\n');

          // Set headers for proper download
          const dateStr = startDate && endDate && startDate === endDate 
               ? startDate 
               : new Date().toISOString().split('T')[0];
          
          res.setHeader('Content-Type', 'text/csv; charset=utf-8');
          res.setHeader('Content-Disposition', `attachment; filename="payments_${dateStr}.csv"`);
          res.send(csvContent);
     } catch (error) {
          res.status(500).json({ message: error.message });
     }
});

export default router;
