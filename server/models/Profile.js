import mongoose from 'mongoose';

const profileSchema = new mongoose.Schema(
  {
    key: { type: String, default: 'main', unique: true },
    name: { type: String, required: true },
    handle: { type: String, default: '' },
    role: { type: String, default: '' },
    tagline: { type: String, default: '' },
    bio: { type: String, default: '' },
    location: { type: String, default: '' },
    availability: { type: String, default: '' },
    website: { type: String, default: '' },
    phone: { type: String, default: '' },
    degree: { type: String, default: '' },
    city: { type: String, default: '' },
    aboutImage: { type: String, default: './hero-illustration.jpg' },
    aboutSummary: { type: String, default: '' },
    heroImage: { type: String, default: './hero-illustration.jpg' },
    email: { type: String, default: '' },
    github: { type: String, default: '' },
    linkedin: { type: String, default: '' },
    twitter: { type: String, default: '' },
    stats: { type: [mongoose.Schema.Types.Mixed], default: [] },
    techPills: { type: [String], default: [] },
  },
  { timestamps: true }
);

export default mongoose.model('Profile', profileSchema);
