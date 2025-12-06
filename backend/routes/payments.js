import express from 'express';
import { razorpayInstance } from '../config/razorpay.js';
import Payment from '../models/Payment.js';
import crypto from 'crypto';
import Booking from '../models/Booking.js';
import Donation from '../models/Donation.js';
import { optionalAuth, protect, authorize } from '../middleware/auth.js';

const router = express.Router();

router.post('/create-order', optionalAuth, async (req, res) => {
     try {
          const { bookingId, donationId, amount } = req.body;

          const normalizedAmount = Number(amount);
          if (Number.isNaN(normalizedAmount) || normalizedAmount <= 0 || normalizedAmount > 1000000) {
               return res.status(400).json({ message: 'Invalid amount' });
          }

          const options = {
               amount: normalizedAmount * 100,
               currency: 'INR',
               receipt: `rcpt_${Date.now()}`,
          };

          const order = await razorpayInstance.orders.create(options);

          const payment = await Payment.create({
               user: req.user?._id, // User can be null for anonymous donations
               booking: bookingId,
               donation: donationId,
               temple: req.body.templeId,
               amount: normalizedAmount,
               razorpayOrderId: order.id,
          });

          if (bookingId) {
               await Booking.findByIdAndUpdate(bookingId, { razorpayOrderId: order.id });
          }
          if (donationId) {
               await Donation.findByIdAndUpdate(donationId, { razorpayOrderId: order.id });
          }

          res.json({
               keyId: process.env.RAZORPAY_KEY_ID, // Send key to frontend
               orderId: order.id,
               amount: order.amount,
               currency: order.currency,
               payment
          });
     } catch (error) {
          res.status(500).json({ message: error.message });
     }
});

const verifyPaymentHandler = async (req, res) => {
     try {
          const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;

          const crypto = await import('crypto');
          const hmac = crypto.createHmac('sha256', process.env.RAZORPAY_KEY_SECRET);
          hmac.update(`${razorpay_order_id}|${razorpay_payment_id}`);
          const generated_signature = hmac.digest('hex');

          if (generated_signature === razorpay_signature) {
               const payment = await Payment.findOneAndUpdate(
                    { razorpayOrderId: razorpay_order_id },
                    {
                         razorpayPaymentId: razorpay_payment_id,
                         razorpaySignature: razorpay_signature,
                         status: 'captured'
                    },
                    { new: true }
               );

               if (payment?.booking) {
                    await Booking.findByIdAndUpdate(payment.booking, {
                         paymentStatus: 'paid',
                         status: 'confirmed',
                         razorpayPaymentId: razorpay_payment_id
                    });
               }
               if (payment?.donation) {
                    await Donation.findByIdAndUpdate(payment.donation, {
                         paymentStatus: 'paid',
                         razorpayPaymentId: razorpay_payment_id
                    });
               }

               return res.json({ success: true, payment });
          }

          res.status(400).json({ success: false, message: 'Invalid signature' });
     } catch (error) {
          res.status(500).json({ message: error.message });
     }
};

router.post('/verify', optionalAuth, verifyPaymentHandler);
router.post('/verify-signature', optionalAuth, verifyPaymentHandler);

// Guest-friendly donation order creator (used when donor info comes from the form directly)
router.post('/create-donation-order', optionalAuth, async (req, res) => {
     try {
          const { amount, donorName, email, phone, temple } = req.body;

          if (!amount || !donorName || !email || !phone || !temple) {
               return res.status(400).json({ message: 'Amount, donor details, and temple are required' });
          }

          const normalizedAmount = Number(amount);
          if (Number.isNaN(normalizedAmount) || normalizedAmount <= 0) {
               return res.status(400).json({ message: 'Invalid donation amount' });
          }

          const donation = await Donation.create({
               temple,
               donorName,
               email,
               phone,
               amount: normalizedAmount,
               user: req.user?._id
          });

          const options = {
               amount: normalizedAmount * 100,
               currency: 'INR',
               receipt: `don_${Date.now()}`,
          };

          const order = await razorpayInstance.orders.create(options);

          await Payment.create({
               user: req.user?._id,
               donation: donation._id,
               temple,
               amount: normalizedAmount,
               razorpayOrderId: order.id,
          });

          await Donation.findByIdAndUpdate(donation._id, { razorpayOrderId: order.id });

          res.json({
               orderId: order.id,
               amount: order.amount,
               razorpayKey: process.env.RAZORPAY_KEY_ID,
               donationId: donation._id
          });
     } catch (error) {
          res.status(500).json({ message: error.message });
     }
});

// Razorpay Webhook
router.post('/webhook', async (req, res) => {
     const secret = process.env.RAZORPAY_WEBHOOK_SECRET;

     try {
          const shasum = crypto.createHmac('sha256', secret);
          shasum.update(JSON.stringify(req.body));
          const digest = shasum.digest('hex');

          if (digest === req.headers['x-razorpay-signature']) {
               // Signature is valid
               const { event, payload } = req.body;

               if (event === 'payment.failed') {
                    const { order_id, payment_id } = payload.payment.entity;

                    const payment = await Payment.findOneAndUpdate(
                         { razorpayOrderId: order_id },
                         {
                              status: 'failed',
                              razorpayPaymentId: payment_id, // Store the failed payment ID
                              webhookData: payload // Store the full failure reason
                         },
                         { new: true }
                    );

                    if (payment && payment.donation) {
                         await Donation.findByIdAndUpdate(payment.donation, {
                              paymentStatus: 'failed'
                         });
                    }
                    // You can add similar logic for Bookings if needed
               }

               // You can handle other events like 'payment.captured' here as a fallback
          } else {
               // Signature is invalid
               return res.status(400).json({ status: 'error', message: 'Invalid signature' });
          }

          res.json({ status: 'ok' });
     } catch (error) {
          console.error('Webhook Error:', error);
          res.status(500).json({ message: 'Webhook processing failed', error: error.message });
     }
});

// Delete payment (super_admin only)
router.delete('/:id', protect, authorize('super_admin'), async (req, res) => {
     try {
          const payment = await Payment.findById(req.params.id);

          if (!payment) {
               return res.status(404).json({ message: 'Payment not found' });
          }

          // Delete related booking/donation if needed
          if (payment.booking) {
               await Booking.findByIdAndDelete(payment.booking);
          }
          if (payment.donation) {
               await Donation.findByIdAndDelete(payment.donation);
          }

          await Payment.findByIdAndDelete(req.params.id);

          res.json({ message: 'Payment deleted successfully' });
     } catch (error) {
          res.status(500).json({ message: error.message });
     }
});

export default router;
