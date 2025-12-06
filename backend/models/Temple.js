import mongoose from 'mongoose';

const templeSchema = new mongoose.Schema({
     name: { type: String, required: true },
     nameHindi: { type: String, required: true },
     type: {
          type: String,
          enum: ['temple', 'ashram'],
          required: true
     },
     description: { type: String },
     descriptionHindi: { type: String },
     address: { type: String, required: true },
     phone: { type: String },
     email: { type: String },
     image: { type: String },
     photos: [{ type: String }],
     assignedMandirImages: [{ type: Number }], // Indices of mandir images (1-9)
     isActive: { type: Boolean, default: true },
     settings: {
          allowBookings: { type: Boolean, default: true },
          allowDonations: { type: Boolean, default: true },
          maxBookingsPerSlot: { type: Number, default: 50 },
     }
}, { timestamps: true });

export default mongoose.model('Temple', templeSchema);
