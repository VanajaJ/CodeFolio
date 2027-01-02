import path from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';
import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import Portfolio from './models/Portfolio.js';
import ContactMessage from './models/ContactMessage.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.resolve(__dirname, '../.env'), override: true });

const app = express();
const PORT = process.env.PORT || 5000;
const ADMIN_PIN = process.env.ADMIN_PIN || process.env.VITE_ADMIN_PIN || '1234';
const MONGODB_URI = process.env.MONGODB_URI;

app.use(cors());
app.use(express.json({ limit: '10mb' }));

function requireOwnerPin(req, res, next) {
  const pin = req.headers['x-admin-pin'];
  if (!pin || pin !== ADMIN_PIN) {
    return res.status(401).json({ error: 'Unauthorized: invalid owner PIN' });
  }
  next();
}

app.get('/', (_req, res) => {
  res.json({
    ok: true,
    service: 'CodeFolio API',
    dbConnected: mongoose.connection.readyState === 1,
    endpoints: ['/api/health', '/api/portfolio', '/api/contact'],
  });
});

app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    dbConnected: mongoose.connection.readyState === 1,
  });
});

// Get saved portfolio from MongoDB Atlas
app.get('/api/portfolio', async (_req, res) => {
  try {
    const doc = await Portfolio.findOne({ key: 'main' }).lean();
    if (!doc) {
      return res.status(404).json({ error: 'Portfolio not initialized yet' });
    }
    res.json({
      profile: doc.profile,
      skills: doc.skills,
      techPills: doc.techPills,
      projects: doc.projects,
      timeline: doc.timeline,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Save/Update portfolio in MongoDB Atlas (Owner PIN required)
app.put('/api/portfolio', requireOwnerPin, async (req, res) => {
  try {
    const { profile, skills, techPills, projects, timeline } = req.body;
    const updated = await Portfolio.findOneAndUpdate(
      { key: 'main' },
      { key: 'main', profile, skills, techPills, projects, timeline },
      { new: true, upsert: true }
    ).lean();

    res.json({
      saved: true,
      updatedAt: updated.updatedAt,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Save contact form message to MongoDB Atlas
app.post('/api/contact', async (req, res) => {
  try {
    const { name, email, message } = req.body;
    if (!name?.trim() || !email?.trim() || !message?.trim()) {
      return res.status(400).json({ error: 'All fields are required' });
    }
    const created = await ContactMessage.create({ name, email, message });
    res.status(201).json({ saved: true, id: created._id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// List contact messages (Owner PIN required)
app.get('/api/contact', requireOwnerPin, async (_req, res) => {
  try {
    const messages = await ContactMessage.find().sort({ createdAt: -1 }).lean();
    res.json(messages);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

async function start() {
  if (
    !MONGODB_URI ||
    MONGODB_URI.includes('<') ||
    MONGODB_URI.includes('>')
  ) {
    console.error(
      'Invalid MONGODB_URI in .env: remove all < > angle brackets and paste the exact URI from Atlas -> Connect -> Drivers.'
    );
    process.exit(1);
  }

  await mongoose.connect(MONGODB_URI);
  console.log('Connected to MongoDB Atlas');

  app.listen(PORT, () => {
    console.log(`CodeFolio API running on http://localhost:${PORT}`);
  });
}

start().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
