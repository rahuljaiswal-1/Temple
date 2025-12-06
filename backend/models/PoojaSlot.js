import mongoose from 'mongoose';

const poojaSlotSchema = new mongoose.Schema({
     temple: { type: mongoose.Schema.Types.ObjectId, ref: 'Temple', required: true },
     poojaType: {
          type: String,
          enum: ['sundarkand', 'sandhya_aarti', 'rudrabhishek', 'maha_yagya', 'daily_poojan', 'other'],
          required: true
     },
     date: { type: Date, required: true },
     startTime: { type: String, required: true },
     endTime: { type: String, required: true },
     pandit: { type: mongoose.Schema.Types.ObjectId, ref: 'Pandit' },
     maxBookings: { type: Number, default: 1 },
     currentBookings: { type: Number, default: 0 },
     price: { type: Number, default: 0 },
     isAvailable: { type: Boolean, default: true },
     description: { type: String },
     descriptionHindi: { type: String },
}, { timestamps: true });

export default mongoose.model('PoojaSlot', poojaSlotSchema);

