import mongoose from 'mongoose';

const ashramSchema = new mongoose.Schema({
     name: { type: String, required: true },
     nameHindi: { type: String, required: true },
     type: { type: String, enum: ['ashram', 'temple'], default: 'ashram' },
     description: { type: String },
     descriptionHindi: { type: String },
     address: { type: String, required: true },
     phone: { type: String },
     email: { type: String },
     images: [{ type: String }],
     facilities: [{ type: String }], // accommodation, food, meditation hall, etc.
     guruInfo: {
          name: { type: String },
          nameHindi: { type: String },
          bio: { type: String },
          bioHindi: { type: String },
          photo: { type: String }
     },
     programs: [{ type: String }],
     isActive: { type: Boolean, default: true },
     seoMeta: {
          metaTitle: { type: String },
          metaDescription: { type: String },
          metaKeywords: [{ type: String }]
     }
}, { timestamps: true });

export default mongoose.model('Ashram', ashramSchema);

