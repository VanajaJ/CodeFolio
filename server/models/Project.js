import mongoose from 'mongoose';

const projectSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true },
    title: { type: String, required: true },
    category: { type: String, default: 'Full-Stack' },
    shortDesc: { type: String, default: '' },
    fullDesc: { type: String, default: '' },
    tech: { type: [String], default: [] },
    gradient: {
      type: String,
      default: 'from-indigo-500/20 via-purple-500/20 to-cyan-500/20',
    },
    highlights: { type: [String], default: [] },
    liveUrl: { type: String, default: '' },
    repoUrl: { type: String, default: '' },
    year: { type: String, default: '2026' },
    image: { type: String, default: '' },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default mongoose.model('Project', projectSchema);
