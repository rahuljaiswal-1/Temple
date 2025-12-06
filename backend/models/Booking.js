import mongoose from 'mongoose';

const bookingSchema = new mongoose.Schema({
     user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
     event: { type: mongoose.Schema.Types.ObjectId, ref: 'Event', required: true },
     temple: { type: mongoose.Schema.Types.ObjectId, ref: 'Temple', required: true },
     bookingType: {
          type: String,
          enum: ['event', 'chaturmas_stay', 'sundarkand', 'sandhya_aarti', 'shivratri_yagya', 'pooja_slot'],
          required: true
     },
     poojaSlot: { type: mongoose.Schema.Types.ObjectId, ref: 'PoojaSlot' },
     pandit: { type: mongoose.Schema.Types.ObjectId, ref: 'Pandit' },
     attendees: { type: Number, default: 1 },
     foodCount: { type: Number, default: 0 },
     status: {
          type: String,
          enum: ['pending', 'confirmed', 'cancelled', 'completed'],
          default: 'pending'
     },
     paymentStatus: {
          type: String,
          enum: ['pending', 'paid', 'failed', 'refunded'],
          default: 'pending'
     },
     amount: { type: Number, required: true },
     razorpayOrderId: { type: String },
     razorpayPaymentId: { type: String },
     notes: { type: String },
     approvalStatus: {
          type: String,
          enum: ['pending', 'approved', 'rejected'],
          default: 'approved'
     },
     approvedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
     approvalNotes: { type: String },
}, { timestamps: true });

export default mongoose.model('Booking', bookingSchema);
