// import express from 'express';
// import cors from 'cors';
// import helmet from 'helmet';
// import morgan from 'morgan';
// import dotenv from 'dotenv';
// import connectDB from './config/db.js';
// import authRoutes from './routes/auth.js';
// import templeRoutes from './routes/temples.js';
// import eventRoutes from './routes/events.js';
// import bookingRoutes from './routes/bookings.js';
// import paymentRoutes from './routes/payments.js';
// import donationRoutes from './routes/donations.js';
// import reportRoutes from './routes/reports.js';
// import webhookRoutes from './routes/webhooks.js';
// import { errorHandler } from './middleware/errorHandler.js';

// dotenv.config();

// const app = express();

// // Connect to MongoDB
// connectDB();

// // Middleware
// app.use(helmet());
// app.use(morgan('dev'));
// app.use(cors({ origin: process.env.FRONTEND_URL }));

// // Webhook route (raw body needed for signature verification)
// app.use('/api/webhooks', webhookRoutes);

// app.use(express.json());
// app.use(express.urlencoded({ extended: true }));

// // Routes
// app.use('/api/auth', authRoutes);
// app.use('/api/temples', templeRoutes);
// app.use('/api/events', eventRoutes);
// app.use('/api/bookings', bookingRoutes);
// app.use('/api/payments', paymentRoutes);
// app.use('/api/donations', donationRoutes);
// app.use('/api/reports', reportRoutes);

// // Health check
// app.get('/health', (req, res) => {
//      res.json({ status: 'ok', timestamp: new Date() });
// });

// // Error handler
// app.use(errorHandler);

// const PORT = process.env.PORT || 5000;
// app.listen(PORT, () => {
//      console.log(`Server running on port ${PORT}`);
// });
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import dotenv from 'dotenv';
import connectDB from './config/db.js';

// Routes
import authRoutes from './routes/auth.js';
import userRoutes from './routes/users.js';
import templeRoutes from './routes/temples.js';
import eventRoutes from './routes/events.js';
import bookingRoutes from './routes/bookings.js';
import paymentRoutes from './routes/payments.js';
import donationRoutes from './routes/donations.js';
import reportRoutes from './routes/reports.js';
import webhookRoutes from './routes/webhooks.js';
import panditRoutes from './routes/pandits.js';
import blogRoutes from './routes/blogs.js';
import poojaSlotRoutes from './routes/poojaSlots.js';
import ashramRoutes from './routes/ashrams.js';

import { errorHandler } from './middleware/errorHandler.js';

// Load .env
dotenv.config();

const app = express();

// ---------------------
// Connect to MongoDB
// ---------------------
connectDB();

// ---------------------
// Security & Logging
// ---------------------
app.use(helmet());
app.use(morgan('dev'));
app.use(cors({ origin: process.env.FRONTEND_URL }));

/*
   IMPORTANT:
   Razorpay webhook requires RAW body.
   So this MUST come before express.json()
*/
app.use('/api/webhooks', webhookRoutes);

// ---------------------
// Normal JSON Body Parser
// ---------------------
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ---------------------
// API Routes
// ---------------------
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/temples', templeRoutes);
app.use('/api/events', eventRoutes);
app.use('/api/bookings', bookingRoutes);
app.use('/api/payments', paymentRoutes);
app.use('/api/donations', donationRoutes);
app.use('/api/reports', reportRoutes);
app.use('/api/pandits', panditRoutes);
app.use('/api/blogs', blogRoutes);
app.use('/api/pooja-slots', poojaSlotRoutes);
app.use('/api/ashrams', ashramRoutes);

// ---------------------
// Health Check
// ---------------------
app.get('/health', (req, res) => {
     res.json({ status: 'ok', timestamp: new Date() });
});

// ---------------------
// Error Handler
// ---------------------
app.use(errorHandler);

// ---------------------
// Start Server
// ---------------------
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
     console.log(`Server running on port ${PORT}`);
});
