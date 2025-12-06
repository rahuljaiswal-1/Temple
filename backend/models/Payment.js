import mongoose from 'mongoose';

const paymentSchema = new mongoose.Schema({
     user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
     booking: { type: mongoose.Schema.Types.ObjectId, ref: 'Booking' },
     donation: { type: mongoose.Schema.Types.ObjectId, ref: 'Donation' },
     temple: { type: mongoose.Schema.Types.ObjectId, ref: 'Temple', required: true },
     amount: { type: Number, required: true },
     currency: { type: String, default: 'INR' },
     razorpayOrderId: { type: String, required: true },
     razorpayPaymentId: { type: String },
     razorpaySignature: { type: String },
     status: {
          type: String,
          enum: ['created', 'authorized', 'captured', 'failed', 'refunded'],
          default: 'created'
     },
     method: { type: String },
     email: { type: String },
     phone: { type: String },
     receiptUrl: { type: String },
     webhookData: { type: mongoose.Schema.Types.Mixed },
     reconciled: { type: Boolean, default: false },
     reconciledAt: { type: Date },
     reconciledBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
}, { timestamps: true });

export default mongoose.model('Payment', paymentSchema);
