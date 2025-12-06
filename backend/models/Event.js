import mongoose from 'mongoose';

const eventSchema = new mongoose.Schema({
     temple: { type: mongoose.Schema.Types.ObjectId, ref: 'Temple', required: true },
     title: { type: String, required: true },
     titleHindi: { type: String, required: true },
     description: { type: String },
     descriptionHindi: { type: String },
     eventType: {
          type: String,
          enum: [
               'daily_poojan', 
               'rudrabhishek', 
               'bhasma_aarti', 
               'sundarkand_path', 
               'bhajan_sandhya', 
               'sandhya_aarti', 
               'chaturmas_tapasya', 
               'maha_shivratri', 
               'shravan_maas', 
               'pradosh_vrat', 
               'pandit_poojan', 
               'special_festival',
               'puja', 
               'bhajan', 
               'chaturmas', 
               'special', 
               'other'
          ],
          required: true
     },
     ritualDetails: {
          mantras: [{ type: String }],
          duration: { type: String },
          requirements: [{ type: String }],
          benefits: { type: String },
          benefitsHindi: { type: String }
     },
     panditAvailable: { type: Boolean, default: false },
     bookingRequired: { type: Boolean, default: true },
     date: { type: Date, required: true },
     startTime: { type: String, required: true },
     endTime: { type: String, required: true },
     isRecurring: { type: Boolean, default: false },
     recurringPattern: {
          frequency: { type: String, enum: ['daily', 'weekly', 'monthly'] },
          daysOfWeek: [{ type: Number, min: 0, max: 6 }],
          endDate: { type: Date }
     },
     maxAttendees: { type: Number, default: 100 },
     currentAttendees: { type: Number, default: 0 },
     requiresApproval: { type: Boolean, default: false },
     price: { type: Number, default: 0 },
     foodCount: { type: Boolean, default: false },
     isActive: { type: Boolean, default: true },
}, { timestamps: true });

export default mongoose.model('Event', eventSchema);
