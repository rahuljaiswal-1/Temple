import mongoose from 'mongoose';

const panditSchema = new mongoose.Schema({
     name: { type: String, required: true },
     nameHindi: { type: String, required: true },
     email: { type: String },
     phone: { type: String, required: true },
     photo: { type: String },
     specialization: [{ 
          type: String,
          enum: ['rudrabhishek', 'sundarkand', 'sandhya_aarti', 'maha_yagya', 'daily_poojan', 'other']
     }],
     experience: { type: Number }, // years
     languages: [{ type: String }], // Hindi, Sanskrit, English, etc.
     bio: { type: String },
     bioHindi: { type: String },
     temple: { type: mongoose.Schema.Types.ObjectId, ref: 'Temple' },
     isAvailable: { type: Boolean, default: true },
     rating: { type: Number, default: 0, min: 0, max: 5 },
     totalBookings: { type: Number, default: 0 },
     isActive: { type: Boolean, default: true },
}, { timestamps: true });

export default mongoose.model('Pandit', panditSchema);

