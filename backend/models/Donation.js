import mongoose from 'mongoose';

const donationSchema = new mongoose.Schema({
     user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
     temple: { type: mongoose.Schema.Types.ObjectId, ref: 'Temple', required: true },
     donorName: { type: String, required: true },
     email: { type: String, required: true },
     phone: { type: String, required: true },
     amount: { type: Number, required: true },
     purpose: { type: String },
     isAnonymous: { type: Boolean, default: false },
     paymentStatus: {
          type: String,
          enum: ['pending', 'paid', 'failed'],
          default: 'pending'
     },
     razorpayOrderId: { type: String },
     razorpayPaymentId: { type: String },
     receiptUrl: { type: String },
}, { timestamps: true });

export default mongoose.model('Donation', donationSchema);
