import mongoose from 'mongoose';

const blogSchema = new mongoose.Schema({
     title: { type: String, required: true },
     titleHindi: { type: String, required: true },
     slug: { type: String, required: true, unique: true },
     content: { type: String, required: true },
     contentHindi: { type: String, required: true },
     excerpt: { type: String },
     excerptHindi: { type: String },
     author: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
     category: {
          type: String,
          enum: ['spiritual', 'festival', 'ritual', 'temple_history', 'general'],
          default: 'spiritual'
     },
     featuredImage: { type: String },
     tags: [{ type: String }],
     views: { type: Number, default: 0 },
     isPublished: { type: Boolean, default: false },
     publishedAt: { type: Date },
     seoMeta: {
          metaTitle: { type: String },
          metaDescription: { type: String },
          metaKeywords: [{ type: String }]
     }
}, { timestamps: true });

export default mongoose.model('Blog', blogSchema);

