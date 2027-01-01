import { useState, useEffect, useRef } from 'react';
import { Layout, Server, Wrench } from 'lucide-react';

const CATEGORY_META = {
  Frontend: {
    icon: Layout,
    color: 'text-indigo-500 bg-indigo-500/10',
    stroke: '#6366f1',
    badge: 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-400',
  },
  'Backend & Data': {
    icon: Server,
    color: 'text-purple-500 bg-purple-500/10',
    stroke: '#a855f7',
    badge: 'bg-purple-500/10 text-purple-600 dark:text-purple-400',
  },
  'Tools & Cloud': {
    icon: Wrench,
    color: 'text-cyan-500 bg-cyan-500/10',
    stroke: '#06b6d4',
    badge: 'bg-cyan-500/10 text-cyan-600 dark:text-cyan-400',
  },
};

function getProficiencyLabel(level) {
  if (level >= 90) return 'Expert';
  if (level >= 80) return 'Advanced';
  return 'Proficient';
}

function CircularMeter({ level, strokeColor }) {
  const radius = 20;
  const circumference = 2 * Math.PI * radius;
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  const [displayLevel, setDisplayLevel] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
        } else {
          setInView(false);
          setDisplayLevel(0);
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [level]);

  useEffect(() => {
    if (!inView) return;
    let rafId;
    const duration = 1100;
    const startTime = performance.now();

    const step = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayLevel(Math.round(eased * level));
      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [inView, level]);

  const offset = circumference - (displayLevel / 100) * circumference;

  return (
    <div
      ref={ref}
      className="relative w-12 h-12 flex items-center justify-center shrink-0"
    >
      <svg className="w-12 h-12 -rotate-90" viewBox="0 0 48 48">
        <circle
          cx="24"
          cy="24"
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth="4"
          className="text-slate-200 dark:text-white/10"
        />
        <circle
          cx="24"
          cy="24"
          r={radius}
          fill="none"
          stroke={strokeColor}
          strokeWidth="4"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
        />
      </svg>
      <span className="absolute font-mono text-[11px] font-bold text-slate-800 dark:text-slate-100">
        {displayLevel}%
      </span>
    </div>
  );
}

export default function Skills({ skills, techPills }) {
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = ['All', ...skills.map((g) => g.category)];

  const visibleSkills = skills
    .filter((g) => activeCategory === 'All' || g.category === activeCategory)
    .flatMap((g) =>
      g.items.map((item) => ({
        ...item,
        category: g.category,
      }))
    );

  return (
    <section
      id="skills"
      className="py-8 sm:py-12 lg:min-h-[calc(100vh-5rem)] lg:flex lg:flex-col lg:justify-center scroll-mt-20"
    >
      <div className="w-full px-5 sm:px-8 lg:px-12 space-y-8">
        {/* Header + Filter Pills */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <span className="font-mono text-xs uppercase tracking-widest text-indigo-500 dark:text-indigo-400 font-semibold">
              02 / Skills &amp; Stack
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
              Tools &amp; technologies I{' '}
              <span className="gradient-text">build with</span>
            </h2>
            <p className="text-slate-600 dark:text-slate-400">
              A balanced toolkit spanning interactive frontends, scalable backends, and modern developer workflows.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all cursor-pointer ${
                    active
                      ? 'bg-gradient-to-r from-indigo-500 to-cyan-500 text-white shadow-md shadow-indigo-500/20'
                      : 'glass text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Radial Ring Skill Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {visibleSkills.map((skill) => {
            const meta = CATEGORY_META[skill.category] || CATEGORY_META.Frontend;
            const Icon = meta.icon;
            return (
              <div
                key={`${skill.category}-${skill.name}`}
                className="glass glass-hover rounded-2xl p-4 flex items-center justify-between gap-3"
              >
                <div className="min-w-0 space-y-1.5">
                  <div className="flex items-center gap-2">
                    <span
                      className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${meta.color}`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-mono font-semibold ${meta.badge}`}
                    >
                      {getProficiencyLabel(skill.level)}
                    </span>
                  </div>
                  <h3 className="font-bold text-sm sm:text-base text-slate-800 dark:text-slate-100 truncate">
                    {skill.name}
                  </h3>
                  <p className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                    {skill.category}
                  </p>
                </div>

                <CircularMeter level={skill.level} strokeColor={meta.stroke} />
              </div>
            );
          })}
        </div>

        {/* Quick Tech Pills */}
        <div className="flex flex-wrap gap-2.5 pt-1">
          {techPills.map((tech) => (
            <span
              key={tech}
              className="px-4 py-1.5 rounded-full glass text-xs sm:text-sm font-mono text-slate-700 dark:text-slate-300 hover:border-indigo-400/50 hover:-translate-y-0.5 transition-all"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
