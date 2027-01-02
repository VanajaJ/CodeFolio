import mongoose from 'mongoose';

const timelineItemSchema = new mongoose.Schema(
  {
    id: { type: Number, required: true, unique: true },
    type: {
      type: String,
      enum: ['Experience', 'Education'],
      default: 'Experience',
    },
    role: { type: String, required: true },
    org: { type: String, default: '' },
    period: { type: String, default: '' },
    description: { type: String, default: '' },
    tags: { type: [String], default: [] },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default mongoose.model('TimelineItem', timelineItemSchema);
