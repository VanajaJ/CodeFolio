import mongoose from 'mongoose';

const skillCategorySchema = new mongoose.Schema(
  {
    category: { type: String, required: true, unique: true },
    accent: { type: String, default: 'from-indigo-500 to-cyan-500' },
    order: { type: Number, default: 0 },
    items: [
      {
        name: { type: String, required: true },
        level: { type: Number, default: 80 },
      },
    ],
  },
  { timestamps: true }
);

export default mongoose.model('Skill', skillCategorySchema);
