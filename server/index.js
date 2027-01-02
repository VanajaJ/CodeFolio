import path from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';
import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import Portfolio from './models/Portfolio.js';
import Profile from './models/Profile.js';
import Skill from './models/Skill.js';
import Project from './models/Project.js';
import TimelineItem from './models/TimelineItem.js';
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

/**
 * Helper: Sync full payload across normalized collections
 * (profiles, skills, projects, timelineitems)
 */
async function saveNormalizedPortfolio({
  profile = {},
  skills = [],
  techPills = [],
  projects = [],
  timeline = [],
}) {
  await Profile.findOneAndUpdate(
    { key: 'main' },
    { key: 'main', ...profile, techPills },
    { new: true, upsert: true }
  );

  // Sync Skill categories
  await Skill.deleteMany({});
  if (skills.length > 0) {
    await Skill.insertMany(
      skills.map((s, idx) => ({
        category: s.category,
        accent: s.accent,
        order: idx,
        items: s.items || [],
      }))
    );
  }

  // Sync Projects
  await Project.deleteMany({});
  if (projects.length > 0) {
    await Project.insertMany(
      projects.map((p, idx) => ({
        ...p,
        order: idx,
      }))
    );
  }

  // Sync Timeline items
  await TimelineItem.deleteMany({});
  if (timeline.length > 0) {
    await TimelineItem.insertMany(
      timeline.map((t, idx) => ({
        ...t,
        order: idx,
      }))
    );
  }
}

/**
 * Helper: Migrate legacy single-doc `portfolios` into normalized collections once
 */
async function migrateLegacyIfNeeded() {
  const existingProfile = await Profile.findOne({ key: 'main' }).lean();
  if (existingProfile) return;

  const legacy = await Portfolio.findOne({ key: 'main' }).lean();
  if (!legacy) return;

  await saveNormalizedPortfolio(legacy);
  console.log('Migrated legacy portfolio document into separate collections.');
}

app.get('/', (_req, res) => {
  res.json({
    ok: true,
    service: 'CodeFolio API',
    dbConnected: mongoose.connection.readyState === 1,
    endpoints: [
      '/api/health',
      '/api/portfolio',
      '/api/profile',
      '/api/skills',
      '/api/projects',
      '/api/timeline',
      '/api/contact',
    ],
  });
});

app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    dbConnected: mongoose.connection.readyState === 1,
  });
});

// Aggregated GET across all normalized collections
app.get('/api/portfolio', async (_req, res) => {
  try {
    await migrateLegacyIfNeeded();

    const [profileDoc, skillDocs, projectDocs, timelineDocs] = await Promise.all([
      Profile.findOne({ key: 'main' }).lean(),
      Skill.find().sort({ order: 1 }).lean(),
      Project.find().sort({ order: 1 }).lean(),
      TimelineItem.find().sort({ order: 1 }).lean(),
    ]);

    if (!profileDoc) {
      return res.json({ initialized: false });
    }

    const { _id, __v, key, createdAt, updatedAt, techPills, ...profile } =
      profileDoc;

    res.json({
      profile,
      techPills: techPills || [],
      skills: skillDocs.map(({ category, accent, items }) => ({
        category,
        accent,
        items: (items || []).map(({ name, level }) => ({ name, level })),
      })),
      projects: projectDocs.map(
        ({ _id: _pid, __v: _pv, createdAt: _pc, updatedAt: _pu, order: _po, ...p }) =>
          p
      ),
      timeline: timelineDocs.map(
        ({ _id: _tid, __v: _tv, createdAt: _tc, updatedAt: _tu, order: _to, ...t }) =>
          t
      ),
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Aggregated PUT saving into all 4 normalized collections (Owner PIN required)
app.put('/api/portfolio', requireOwnerPin, async (req, res) => {
  try {
    await saveNormalizedPortfolio(req.body);
    res.json({ saved: true, updatedAt: new Date().toISOString() });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// --- Individual Collection Endpoints ---

app.get('/api/profile', async (_req, res) => {
  try {
    const doc = await Profile.findOne({ key: 'main' }).lean();
    res.json(doc || null);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.put('/api/profile', requireOwnerPin, async (req, res) => {
  try {
    const updated = await Profile.findOneAndUpdate(
      { key: 'main' },
      { key: 'main', ...req.body },
      { new: true, upsert: true }
    ).lean();
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/skills', async (_req, res) => {
  try {
    const docs = await Skill.find().sort({ order: 1 }).lean();
    res.json(docs);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/projects', async (_req, res) => {
  try {
    const docs = await Project.find().sort({ order: 1 }).lean();
    res.json(docs);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/projects', requireOwnerPin, async (req, res) => {
  try {
    const count = await Project.countDocuments();
    const created = await Project.create({ ...req.body, order: count });
    res.status(201).json(created);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.delete('/api/projects/:id', requireOwnerPin, async (req, res) => {
  try {
    await Project.deleteOne({ id: req.params.id });
    res.json({ deleted: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/timeline', async (_req, res) => {
  try {
    const docs = await TimelineItem.find().sort({ order: 1 }).lean();
    res.json(docs);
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
  await migrateLegacyIfNeeded();

  app.listen(PORT, () => {
    console.log(`CodeFolio API running on http://localhost:${PORT}`);
  });
}

start().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
