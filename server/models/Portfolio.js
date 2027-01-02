import mongoose from 'mongoose';

const portfolioSchema = new mongoose.Schema(
  {
    key: { type: String, default: 'main', unique: true },
    profile: { type: mongoose.Schema.Types.Mixed, required: true },
    skills: { type: [mongoose.Schema.Types.Mixed], default: [] },
    techPills: { type: [String], default: [] },
    projects: { type: [mongoose.Schema.Types.Mixed], default: [] },
    timeline: { type: [mongoose.Schema.Types.Mixed], default: [] },
  },
  { timestamps: true }
);

export default mongoose.model('Portfolio', portfolioSchema);
