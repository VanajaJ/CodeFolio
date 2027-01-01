import { useState } from 'react';
import {
  X,
  Plus,
  Trash2,
  RotateCcw,
  Download,
  Sparkles,
  FileText,
  Cpu,
  Layers,
  Award,
  Check,
  Copy,
  Upload,
  Wand2,
} from 'lucide-react';
import { PROJECT_CATEGORIES } from '../data/portfolioData';
import {
  HERO_DEFAULT_IMAGE,
  readImageAsAsset,
  removeImageBackground,
} from '../assets/projectAssets';

const TABS = [
  { id: 'profile', label: 'Profile', icon: Sparkles },
  { id: 'about', label: 'About', icon: FileText },
  { id: 'skills', label: 'Skills', icon: Cpu },
  { id: 'projects', label: 'Projects', icon: Layers },
  { id: 'timeline', label: 'Timeline', icon: Award },
];

export default function PortfolioEditor({
  isOpen,
  onClose,
  data,
  onChange,
  onReset,
}) {
  const [activeTab, setActiveTab] = useState('profile');
  const [copiedExport, setCopiedExport] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);

  if (!isOpen) return null;

  const updateProfile = (field, value) => {
    onChange({
      ...data,
      profile: { ...data.profile, [field]: value },
    });
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const assetUrl = await readImageAsAsset(file);
      const cutoutUrl = await removeImageBackground(assetUrl);
      updateProfile('heroImage', cutoutUrl);
    } catch {
      // Ignore invalid image
    }
  };

  const handleRemoveHeroBg = async () => {
    const src = data.profile.heroImage || HERO_DEFAULT_IMAGE;
    try {
      const cutoutUrl = await removeImageBackground(src);
      updateProfile('heroImage', cutoutUrl);
    } catch {
      // Ignore errors
    }
  };

  const handleAboutImageUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const assetUrl = await readImageAsAsset(file, 960);
      updateProfile('aboutImage', assetUrl);
    } catch {
      // Ignore invalid image
    }
  };

  const handleProjectImageUpload = async (index, e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const assetUrl = await readImageAsAsset(file, 960);
      updateProject(index, 'image', assetUrl);
    } catch {
      // Ignore invalid image
    }
  };

  const updateStat = (index, field, value) => {
    const nextStats = data.profile.stats.map((s, i) =>
      i === index ? { ...s, [field]: value } : s
    );
    updateProfile('stats', nextStats);
  };

  const addSkill = (catIndex) => {
    const nextSkills = data.skills.map((cat, i) =>
      i === catIndex
        ? {
            ...cat,
            items: [...cat.items, { name: 'New Skill', level: 80 }],
          }
        : cat
    );
    onChange({ ...data, skills: nextSkills });
  };

  const updateSkillItem = (catIndex, itemIndex, field, value) => {
    const nextSkills = data.skills.map((cat, i) =>
      i === catIndex
        ? {
            ...cat,
            items: cat.items.map((item, j) =>
              j === itemIndex ? { ...item, [field]: value } : item
            ),
          }
        : cat
    );
    onChange({ ...data, skills: nextSkills });
  };

  const deleteSkillItem = (catIndex, itemIndex) => {
    const nextSkills = data.skills.map((cat, i) =>
      i === catIndex
        ? {
            ...cat,
            items: cat.items.filter((_, j) => j !== itemIndex),
          }
        : cat
    );
    onChange({ ...data, skills: nextSkills });
  };

  const addProject = () => {
    const newProj = {
      id: `project-${Date.now()}`,
      title: 'New Project',
      category: 'Full-Stack',
      shortDesc: 'Short summary of what this project does.',
      fullDesc: 'Detailed description of architecture, features, and impact.',
      tech: ['React', 'Tailwind CSS'],
      gradient: 'from-indigo-500/20 via-purple-500/20 to-cyan-500/20',
      highlights: ['Fast & responsive UI', 'Clean modular architecture'],
      liveUrl: 'https://example.com',
      repoUrl: 'https://github.com',
      year: String(new Date().getFullYear()),
    };
    onChange({ ...data, projects: [newProj, ...data.projects] });
  };

  const updateProject = (index, field, value) => {
    const nextProjects = data.projects.map((p, i) =>
      i === index ? { ...p, [field]: value } : p
    );
    onChange({ ...data, projects: nextProjects });
  };

  const deleteProject = (index) => {
    onChange({
      ...data,
      projects: data.projects.filter((_, i) => i !== index),
    });
  };

  const addTimelineItem = () => {
    const nextItem = {
      id: Date.now(),
      type: 'Experience',
      role: 'Software Developer',
      org: 'Company / University',
      period: '2026 — Present',
      description: 'Describe your key responsibilities and achievements.',
      tags: ['React', 'TypeScript'],
    };
    onChange({ ...data, timeline: [nextItem, ...data.timeline] });
  };

  const updateTimelineItem = (index, field, value) => {
    const nextTimeline = data.timeline.map((t, i) =>
      i === index ? { ...t, [field]: value } : t
    );
    onChange({ ...data, timeline: nextTimeline });
  };

  const deleteTimelineItem = (index) => {
    onChange({
      ...data,
      timeline: data.timeline.filter((_, i) => i !== index),
    });
  };

  const handleCopyDataJs = () => {
    const code = `export const PROFILE = ${JSON.stringify(data.profile, null, 2)};\n\nexport const SKILLS = ${JSON.stringify(data.skills, null, 2)};\n\nexport const TECH_PILLS = ${JSON.stringify(data.techPills, null, 2)};\n\nexport const PROJECT_CATEGORIES = ${JSON.stringify(PROJECT_CATEGORIES, null, 2)};\n\nexport const PROJECTS = ${JSON.stringify(data.projects, null, 2)};\n\nexport const TIMELINE = ${JSON.stringify(data.timeline, null, 2)};\n`;
    navigator.clipboard?.writeText(code);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 1800);
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(data, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'codefolio-data.json';
    a.click();
    URL.revokeObjectURL(url);
    setCopiedExport(true);
    setTimeout(() => setCopiedExport(false), 1800);
  };

  const inputCls =
    'w-full px-3.5 py-2 rounded-xl bg-white/80 dark:bg-white/[0.05] border border-slate-200 dark:border-white/10 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 text-sm';

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-slate-950/60 backdrop-blur-sm"
      onClick={onClose}
    >
      <aside
        className="w-full max-w-2xl h-full bg-slate-50 dark:bg-[#0b0f1e] border-l border-slate-200 dark:border-white/10 flex flex-col shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-200 dark:border-white/10 flex items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold">Customize CodeFolio</h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Changes save automatically in your browser.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleCopyDataJs}
              className="px-3 py-1.5 rounded-xl glass text-xs font-medium inline-flex items-center gap-1.5 hover:border-indigo-400/50 cursor-pointer"
              title="Copy portfolioData.js code for permanent deployment"
            >
              {copiedCode ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-500" />
                  <span>Copied JS</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy JS</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={handleExportJson}
              className="px-3 py-1.5 rounded-xl glass text-xs font-medium inline-flex items-center gap-1.5 hover:border-indigo-400/50 cursor-pointer"
              title="Download JSON backup"
            >
              {copiedExport ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-500" />
                  <span>Exported</span>
                </>
              ) : (
                <>
                  <Download className="w-3.5 h-3.5" />
                  <span>Export JSON</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={onReset}
              className="px-3 py-1.5 rounded-xl glass text-xs font-medium inline-flex items-center gap-1.5 text-rose-500 hover:border-rose-400/50 cursor-pointer"
              title="Reset to default template"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close editor"
              className="p-2 rounded-xl glass text-slate-600 dark:text-slate-300 hover:text-rose-500 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="px-6 py-3 border-b border-slate-200 dark:border-white/10 flex gap-2 overflow-x-auto">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium inline-flex items-center gap-2 transition-all cursor-pointer shrink-0 ${
                  active
                    ? 'bg-gradient-to-r from-indigo-500 to-cyan-500 text-white shadow-md shadow-indigo-500/20'
                    : 'glass text-slate-600 dark:text-slate-300'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* PROFILE TAB */}
          {activeTab === 'profile' && (
            <div className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-mono text-slate-500">Name</label>
                  <input
                    className={inputCls}
                    value={data.profile.name}
                    onChange={(e) => updateProfile('name', e.target.value)}
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-mono text-slate-500">Handle</label>
                  <input
                    className={inputCls}
                    value={data.profile.handle}
                    onChange={(e) => updateProfile('handle', e.target.value)}
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-mono text-slate-500">Role</label>
                  <input
                    className={inputCls}
                    value={data.profile.role}
                    onChange={(e) => updateProfile('role', e.target.value)}
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-mono text-slate-500">Availability</label>
                  <input
                    className={inputCls}
                    value={data.profile.availability}
                    onChange={(e) => updateProfile('availability', e.target.value)}
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-mono text-slate-500">Tagline</label>
                <input
                  className={inputCls}
                  value={data.profile.tagline}
                  onChange={(e) => updateProfile('tagline', e.target.value)}
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-mono text-slate-500">About Bio</label>
                <textarea
                  rows={4}
                  className={inputCls}
                  value={data.profile.bio}
                  onChange={(e) => updateProfile('bio', e.target.value)}
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-mono text-slate-500">Location</label>
                  <input
                    className={inputCls}
                    value={data.profile.location}
                    onChange={(e) => updateProfile('location', e.target.value)}
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-mono text-slate-500">Email</label>
                  <input
                    className={inputCls}
                    value={data.profile.email}
                    onChange={(e) => updateProfile('email', e.target.value)}
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-mono text-slate-500">GitHub URL</label>
                  <input
                    className={inputCls}
                    value={data.profile.github}
                    onChange={(e) => updateProfile('github', e.target.value)}
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-mono text-slate-500">LinkedIn URL</label>
                  <input
                    className={inputCls}
                    value={data.profile.linkedin}
                    onChange={(e) => updateProfile('linkedin', e.target.value)}
                  />
                </div>
                <div className="space-y-1 sm:col-span-2">
                  <label className="text-xs font-mono text-slate-500">X / Twitter URL</label>
                  <input
                    className={inputCls}
                    value={data.profile.twitter || ''}
                    onChange={(e) => updateProfile('twitter', e.target.value)}
                  />
                </div>
              </div>

              {/* Hero / Profile Image Upload & Save */}
              <div className="space-y-2 pt-2">
                <label className="text-xs font-mono text-slate-500">
                  Hero / Profile Image
                </label>
                <div className="glass rounded-2xl p-3.5 flex flex-col sm:flex-row items-center gap-4">
                  <img
                    src={data.profile.heroImage || HERO_DEFAULT_IMAGE}
                    alt="Hero preview"
                    className="w-28 h-18 object-cover rounded-xl border border-slate-200 dark:border-white/10 shrink-0"
                  />
                  <div className="flex-1 w-full space-y-2">
                    <input
                      className={inputCls}
                      value={data.profile.heroImage || ''}
                      onChange={(e) => updateProfile('heroImage', e.target.value)}
                      placeholder="Paste image URL or upload below"
                    />
                    <div className="flex flex-wrap items-center gap-2">
                      <label className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold text-white bg-gradient-to-r from-indigo-500 to-cyan-500 hover:opacity-95 cursor-pointer">
                        <Upload className="w-3.5 h-3.5" />
                        <span>Upload Image</span>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleImageUpload}
                          className="hidden"
                        />
                      </label>
                      <button
                        type="button"
                        onClick={handleRemoveHeroBg}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full glass text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:border-indigo-400/50 cursor-pointer"
                        title="Remove solid background so only the person shows"
                      >
                        <Wand2 className="w-3.5 h-3.5" />
                        <span>Remove BG</span>
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          updateProfile('heroImage', HERO_DEFAULT_IMAGE)
                        }
                        className="px-3 py-1.5 rounded-full glass text-xs font-medium text-slate-600 dark:text-slate-300 hover:text-rose-500 cursor-pointer"
                      >
                        Reset Default
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-2 pt-2">
                <label className="text-xs font-mono text-slate-500">Hero Stats</label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {data.profile.stats.map((stat, idx) => (
                    <div key={idx} className="glass rounded-xl p-3 space-y-2">
                      <input
                        className={inputCls}
                        value={stat.value}
                        onChange={(e) => updateStat(idx, 'value', e.target.value)}
                        placeholder="Value (e.g. 3+)"
                      />
                      <input
                        className={inputCls}
                        value={stat.label}
                        onChange={(e) => updateStat(idx, 'label', e.target.value)}
                        placeholder="Label"
                      />
                      <textarea
                        rows={2}
                        className={inputCls}
                        value={stat.subtext || ''}
                        onChange={(e) => updateStat(idx, 'subtext', e.target.value)}
                        placeholder="Short description"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ABOUT TAB */}
          {activeTab === 'about' && (
            <div className="space-y-4">
              <div className="space-y-1">
                <label className="text-xs font-mono text-slate-500">
                  About Intro Paragraph
                </label>
                <textarea
                  rows={3}
                  className={inputCls}
                  value={data.profile.bio}
                  onChange={(e) => updateProfile('bio', e.target.value)}
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-mono text-slate-500">Website</label>
                  <input
                    className={inputCls}
                    value={data.profile.website || ''}
                    onChange={(e) => updateProfile('website', e.target.value)}
                    placeholder="vanaja.dev"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-mono text-slate-500">Degree</label>
                  <input
                    className={inputCls}
                    value={data.profile.degree || ''}
                    onChange={(e) => updateProfile('degree', e.target.value)}
                    placeholder="B.S. Computer Science"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-mono text-slate-500">Phone</label>
                  <input
                    className={inputCls}
                    value={data.profile.phone || ''}
                    onChange={(e) => updateProfile('phone', e.target.value)}
                    placeholder="+91 98765 43210"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-mono text-slate-500">City</label>
                  <input
                    className={inputCls}
                    value={data.profile.city || ''}
                    onChange={(e) => updateProfile('city', e.target.value)}
                    placeholder="Remote · India"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-mono text-slate-500">
                  About Closing Summary
                </label>
                <textarea
                  rows={3}
                  className={inputCls}
                  value={data.profile.aboutSummary || ''}
                  onChange={(e) => updateProfile('aboutSummary', e.target.value)}
                />
              </div>

              {/* About Image Upload */}
              <div className="space-y-2 pt-1">
                <label className="text-xs font-mono text-slate-500">
                  About Section Image
                </label>
                <div className="glass rounded-2xl p-3.5 flex flex-col sm:flex-row items-center gap-4">
                  <img
                    src={data.profile.aboutImage || HERO_DEFAULT_IMAGE}
                    alt="About preview"
                    className="w-28 h-20 object-cover rounded-xl border border-slate-200 dark:border-white/10 shrink-0"
                  />
                  <div className="flex-1 w-full space-y-2">
                    <input
                      className={inputCls}
                      value={data.profile.aboutImage || ''}
                      onChange={(e) => updateProfile('aboutImage', e.target.value)}
                      placeholder="Paste image URL or upload below"
                    />
                    <div className="flex flex-wrap items-center gap-2">
                      <label className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold text-white bg-gradient-to-r from-indigo-500 to-cyan-500 hover:opacity-95 cursor-pointer">
                        <Upload className="w-3.5 h-3.5" />
                        <span>Upload Image</span>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleAboutImageUpload}
                          className="hidden"
                        />
                      </label>
                      <button
                        type="button"
                        onClick={() =>
                          updateProfile('aboutImage', HERO_DEFAULT_IMAGE)
                        }
                        className="px-3 py-1.5 rounded-full glass text-xs font-medium text-slate-600 dark:text-slate-300 hover:text-rose-500 cursor-pointer"
                      >
                        Reset Default
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* SKILLS TAB */}
          {activeTab === 'skills' && (
            <div className="space-y-6">
              {data.skills.map((cat, catIdx) => (
                <div key={cat.category} className="glass rounded-2xl p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="font-bold text-sm">{cat.category}</h3>
                    <button
                      type="button"
                      onClick={() => addSkill(catIdx)}
                      className="px-2.5 py-1 rounded-lg bg-indigo-500/10 text-indigo-500 text-xs font-medium inline-flex items-center gap-1 cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      Add Skill
                    </button>
                  </div>

                  <div className="space-y-2">
                    {cat.items.map((item, itemIdx) => (
                      <div key={itemIdx} className="flex items-center gap-2">
                        <input
                          className={inputCls}
                          value={item.name}
                          onChange={(e) =>
                            updateSkillItem(catIdx, itemIdx, 'name', e.target.value)
                          }
                          placeholder="Skill name"
                        />
                        <input
                          type="number"
                          min="0"
                          max="100"
                          className="w-20 px-3 py-2 rounded-xl bg-white/80 dark:bg-white/[0.05] border border-slate-200 dark:border-white/10 text-sm font-mono"
                          value={item.level}
                          onChange={(e) =>
                            updateSkillItem(
                              catIdx,
                              itemIdx,
                              'level',
                              Math.min(100, Math.max(0, Number(e.target.value)))
                            )
                          }
                        />
                        <button
                          type="button"
                          onClick={() => deleteSkillItem(catIdx, itemIdx)}
                          className="p-2 rounded-xl text-rose-500 hover:bg-rose-500/10 cursor-pointer"
                          aria-label="Delete skill"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* PROJECTS TAB */}
          {activeTab === 'projects' && (
            <div className="space-y-4">
              <button
                type="button"
                onClick={addProject}
                className="w-full py-2.5 rounded-xl bg-gradient-to-r from-indigo-500 to-cyan-500 text-white text-sm font-semibold inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                Add New Project
              </button>

              {data.projects.map((proj, idx) => (
                <div key={proj.id} className="glass rounded-2xl p-4 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs text-indigo-500">
                      #{idx + 1} · {proj.title}
                    </span>
                    <button
                      type="button"
                      onClick={() => deleteProject(idx)}
                      className="p-1.5 rounded-lg text-rose-500 hover:bg-rose-500/10 cursor-pointer"
                      aria-label="Delete project"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="grid sm:grid-cols-3 gap-3">
                    <input
                      className={inputCls}
                      value={proj.title}
                      onChange={(e) => updateProject(idx, 'title', e.target.value)}
                      placeholder="Project Title"
                    />
                    <select
                      className={inputCls}
                      value={proj.category}
                      onChange={(e) => updateProject(idx, 'category', e.target.value)}
                    >
                      {PROJECT_CATEGORIES.filter((c) => c !== 'All').map((c) => (
                        <option key={c} value={c} className="bg-slate-900 text-white">
                          {c}
                        </option>
                      ))}
                    </select>
                    <input
                      className={inputCls}
                      value={proj.year}
                      onChange={(e) => updateProject(idx, 'year', e.target.value)}
                      placeholder="Year"
                    />
                  </div>

                  <input
                    className={inputCls}
                    value={proj.shortDesc}
                    onChange={(e) => updateProject(idx, 'shortDesc', e.target.value)}
                    placeholder="Short description"
                  />

                  <textarea
                    rows={2}
                    className={inputCls}
                    value={proj.fullDesc}
                    onChange={(e) => updateProject(idx, 'fullDesc', e.target.value)}
                    placeholder="Full description"
                  />

                  <div className="grid sm:grid-cols-2 gap-3">
                    <input
                      className={inputCls}
                      value={proj.tech.join(', ')}
                      onChange={(e) =>
                        updateProject(
                          idx,
                          'tech',
                          e.target.value
                            .split(',')
                            .map((s) => s.trim())
                            .filter(Boolean)
                        )
                      }
                      placeholder="Tech (comma separated)"
                    />
                    <input
                      className={inputCls}
                      value={proj.liveUrl}
                      onChange={(e) => updateProject(idx, 'liveUrl', e.target.value)}
                      placeholder="Live URL"
                    />
                  </div>

                  {/* Project Asset Image Upload */}
                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    {proj.image && (
                      <img
                        src={proj.image}
                        alt={proj.title}
                        className="w-16 h-10 object-cover rounded-lg border border-slate-200 dark:border-white/10"
                      />
                    )}
                    <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold text-white bg-gradient-to-r from-indigo-500 to-cyan-500 hover:opacity-95 cursor-pointer">
                      <Upload className="w-3.5 h-3.5" />
                      <span>{proj.image ? 'Change Image' : 'Upload Project Image'}</span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => handleProjectImageUpload(idx, e)}
                        className="hidden"
                      />
                    </label>
                    {proj.image && (
                      <button
                        type="button"
                        onClick={() => updateProject(idx, 'image', '')}
                        className="px-2.5 py-1 rounded-full glass text-xs text-rose-500 cursor-pointer"
                      >
                        Remove
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* TIMELINE TAB */}
          {activeTab === 'timeline' && (
            <div className="space-y-4">
              <button
                type="button"
                onClick={addTimelineItem}
                className="w-full py-2.5 rounded-xl bg-gradient-to-r from-indigo-500 to-cyan-500 text-white text-sm font-semibold inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                Add Experience / Education
              </button>

              {data.timeline.map((item, idx) => (
                <div key={item.id} className="glass rounded-2xl p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <select
                      className="px-3 py-1.5 rounded-xl bg-white/80 dark:bg-white/[0.05] border border-slate-200 dark:border-white/10 text-xs font-mono"
                      value={item.type}
                      onChange={(e) => updateTimelineItem(idx, 'type', e.target.value)}
                    >
                      <option value="Experience" className="bg-slate-900 text-white">
                        Experience
                      </option>
                      <option value="Education" className="bg-slate-900 text-white">
                        Education
                      </option>
                    </select>
                    <button
                      type="button"
                      onClick={() => deleteTimelineItem(idx)}
                      className="p-1.5 rounded-lg text-rose-500 hover:bg-rose-500/10 cursor-pointer"
                      aria-label="Delete timeline item"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="grid sm:grid-cols-3 gap-3">
                    <input
                      className={inputCls}
                      value={item.role}
                      onChange={(e) => updateTimelineItem(idx, 'role', e.target.value)}
                      placeholder="Role / Degree"
                    />
                    <input
                      className={inputCls}
                      value={item.org}
                      onChange={(e) => updateTimelineItem(idx, 'org', e.target.value)}
                      placeholder="Organization"
                    />
                    <input
                      className={inputCls}
                      value={item.period}
                      onChange={(e) => updateTimelineItem(idx, 'period', e.target.value)}
                      placeholder="Period"
                    />
                  </div>

                  <textarea
                    rows={2}
                    className={inputCls}
                    value={item.description}
                    onChange={(e) =>
                      updateTimelineItem(idx, 'description', e.target.value)
                    }
                    placeholder="Description"
                  />
                </div>
              ))}
            </div>
          )}
        </div>
      </aside>
    </div>
  );
}
