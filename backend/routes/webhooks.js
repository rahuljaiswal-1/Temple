// import express from 'express';
// import crypto from 'crypto';
// import Payment from '../models/Payment.js';
// import Booking from '../models/Booking.js';
// import Donation from '../models/Donation.js';

// const router = express.Router();

// router.post('/razorpay', express.raw({ type: 'application/json' }), async (req, res) => {
//      try {
//           const signature = req.headers['x-razorpay-signature'];
//           const body = req.body.toString();

//           const expectedSignature = crypto
//                .createHmac('sha256', process.env.RAZORPAY_WEBHOOK_SECRET)
//                .update(body)
//                .digest('hex');

//           if (signature !== expectedSignature) {
//                return res.status(400).json({ message: 'Invalid signature' });
//           }

//           const event = JSON.parse(body);
//           const paymentEntity = event.payload.payment.entity;

//           const payment = await Payment.findOneAndUpdate(
//                { razorpayOrderId: paymentEntity.order_id },
//                {
//                     razorpayPaymentId: paymentEntity.id,
//                     status: paymentEntity.status,
//                     method: paymentEntity.method,
//                     email: paymentEntity.email,
//                     phone: paymentEntity.contact,
//                     webhookData: event
//                },
//                { new: true }
//           );

//           if (payment) {
//                if (paymentEntity.status === 'captured') {
//                     if (payment.booking) {
//                          await Booking.findByIdAndUpdate(payment.booking, {
//                               paymentStatus: 'paid',
//                               status: 'confirmed'
//                          });
//                     }
//                     if (payment.donation) {
//                          await Donation.findByIdAndUpdate(payment.donation, {
//                               paymentStatus: 'paid'
//                          });
//                     }
//                } else if (paymentEntity.status === 'failed') {
//                     if (payment.booking) {
//                          await Booking.findByIdAndUpdate(payment.booking, { paymentStatus: 'failed' });
//                     }
//                     if (payment.donation) {
//                          await Donation.findByIdAndUpdate(payment.donation, { paymentStatus: 'failed' });
//                     }
//                }
//           }

//           res.json({ status: 'ok' });
//      } catch (error) {
//           console.error('Webhook error:', error);
//           res.status(500).json({ message: error.message });
//      }
// });

// export default router;

import express from 'express';
import crypto from 'crypto';
import Payment from '../models/Payment.js';
import Booking from '../models/Booking.js';
import Donation from '../models/Donation.js';

const router = express.Router();

// Razorpay Webhook
router.post(
     '/razorpay',
     express.raw({ type: 'application/json' }),   // RAW body required by Razorpay
     async (req, res) => {
          try {
               const webhookSecret = process.env.RAZORPAY_WEBHOOK_SECRET;

               const signature = req.headers['x-razorpay-signature'];
               const rawBody = req.body; // Buffer

               if (!signature || !rawBody) {
                    return res.status(400).json({ message: 'Invalid webhook data' });
               }

               // Verify signature
               const expectedSignature = crypto
                    .createHmac('sha256', webhookSecret)
                    .update(rawBody)
                    .digest('hex');

               if (signature !== expectedSignature) {
                    console.log('❌ Invalid Razorpay signature');
                    return res.status(400).json({ message: 'Invalid signature' });
               }

               console.log('✔ Razorpay Webhook Verified');

               const event = JSON.parse(rawBody.toString());
               const paymentEntity = event?.payload?.payment?.entity;

               if (!paymentEntity) {
                    return res.status(400).json({ message: 'Invalid payment entity' });
               }

               // Update payment record
               const payment = await Payment.findOneAndUpdate(
                    { razorpayOrderId: paymentEntity.order_id },
                    {
                         razorpayPaymentId: paymentEntity.id,
                         status: paymentEntity.status,
                         method: paymentEntity.method,
                         email: paymentEntity.email,
                         phone: paymentEntity.contact,
                         webhookData: event
                    },
                    { new: true }
               );

               if (payment) {
                    // Captured (Payment Success)
                    if (paymentEntity.status === 'captured') {
                         if (payment.booking) {
                              await Booking.findByIdAndUpdate(payment.booking, {
                                   paymentStatus: 'paid',
                                   status: 'confirmed'
                              });
                         }

                         if (payment.donation) {
                              await Donation.findByIdAndUpdate(payment.donation, {
                                   paymentStatus: 'paid'
                              });
                         }
                    }

                    // Failed Payment
                    if (paymentEntity.status === 'failed') {
                         if (payment.booking) {
                              await Booking.findByIdAndUpdate(payment.booking, {
                                   paymentStatus: 'failed'
                              });
                         }

                         if (payment.donation) {
                              await Donation.findByIdAndUpdate(payment.donation, {
                                   paymentStatus: 'failed'
                              });
                         }
                    }
               }

               // Razorpay requires a 200 response **even if error occurred**
               res.status(200).json({ status: 'ok' });

          } catch (error) {
               console.error('Webhook Error:', error);

               // Still respond 200 to Razorpay
               res.status(200).json({ status: 'received', error: error.message });
          }
     }
);

export default router;
