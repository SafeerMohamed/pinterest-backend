import mongoose from 'mongoose';
import { POST_CATEGORIES } from '../constants/index.js';

const postSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,
      maxlength: [120, 'Title cannot exceed 120 characters'],
    },
    description: {
      type: String,
      maxlength: [2000, 'Description cannot exceed 2000 characters'],
      default: '',
    },
    image: {
      type: String,
      required: [true, 'Image is required'],
    },
    imageHeight: { type: Number, default: 400 },
    category: {
      type: String,
      enum: POST_CATEGORIES,
      required: true,
      index: true,
    },
    tags: [{ type: String, trim: true, lowercase: true, index: true }],
    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    isSeeded: { type: Boolean, default: false, index: true },
    likesCount: { type: Number, default: 0, index: true },
    commentsCount: { type: Number, default: 0 },
    savesCount: { type: Number, default: 0, index: true },
  },
  { timestamps: true }
);

postSchema.index({ title: 'text', description: 'text', tags: 'text' });
postSchema.index({ category: 1, createdAt: -1 });
postSchema.index({ category: 1, likesCount: -1 });
postSchema.index({ author: 1, createdAt: -1 });
postSchema.index({ createdAt: -1 });
postSchema.index({ likesCount: -1, savesCount: -1 });

export default mongoose.model('Post', postSchema);
