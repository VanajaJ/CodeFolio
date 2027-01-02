import { useState, useEffect } from 'react';
import { Lock, X } from 'lucide-react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Timeline from './components/Timeline';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ScrollButton from './components/ScrollButton';
import Reveal from './components/Reveal';
import PortfolioEditor from './components/PortfolioEditor';
import { fetchPortfolioFromDB, savePortfolioToDB } from './utils/api';
import {
  PROFILE,
  SKILLS,
  TECH_PILLS,
  PROJECTS,
  TIMELINE,
} from './data/portfolioData';

const STORAGE_KEY = 'codefolio-data-v1';
const OWNER_KEY = 'codefolio-owner-unlocked';
const OWNER_PIN = import.meta.env.VITE_ADMIN_PIN || '1234';

const DEFAULT_DATA = {
  profile: PROFILE,
  skills: SKILLS,
  techPills: TECH_PILLS,
  projects: PROJECTS,
  timeline: TIMELINE,
};

export default function App() {
  const [isDark, setIsDark] = useState(() => {
    if (typeof window === 'undefined') return true;
    const saved = localStorage.getItem('codefolio-theme');
    return saved ? saved === 'dark' : true;
  });

  const [portfolioData, setPortfolioData] = useState(() => {
    if (typeof window === 'undefined') return DEFAULT_DATA;
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (!saved) return DEFAULT_DATA;
      const parsed = JSON.parse(saved);
      const filteredStats = parsed?.profile?.stats
        ? parsed.profile.stats
            .filter((s) => s.label !== 'Coffee Cups')
            .map((s, idx) => ({
              ...s,
              subtext:
                s.subtext || DEFAULT_DATA.profile.stats[idx]?.subtext || '',
            }))
        : DEFAULT_DATA.profile.stats;
      return {
        ...DEFAULT_DATA,
        ...parsed,
        profile: {
          ...DEFAULT_DATA.profile,
          ...parsed.profile,
          stats: filteredStats,
        },
      };
    } catch {
      return DEFAULT_DATA;
    }
  });

  const [isOwner, setIsOwner] = useState(() => {
    if (typeof window === 'undefined') return false;
    return sessionStorage.getItem(OWNER_KEY) === '1';
  });

  const [editorOpen, setEditorOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('about');
  const [unlockModalOpen, setUnlockModalOpen] = useState(false);
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState(false);
  const [dbStatus, setDbStatus] = useState('local'); // 'local' | 'saving' | 'saved' | 'error'

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('codefolio-theme', isDark ? 'dark' : 'light');
  }, [isDark]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(portfolioData));
    } catch {
      // Ignore storage quota errors
    }
  }, [portfolioData]);

  // Load saved portfolio from MongoDB Atlas on mount (if API is running)
  useEffect(() => {
    let cancelled = false;
    fetchPortfolioFromDB()
      .then((remote) => {
        if (!cancelled && remote && remote.profile) {
          setPortfolioData((prev) => ({
            ...prev,
            ...remote,
            profile: { ...prev.profile, ...remote.profile },
          }));
          setDbStatus('saved');
        }
      })
      .catch(() => {
        // Fallback silently to localStorage / default data
      });
    return () => {
      cancelled = true;
    };
  }, []);

  // Auto-save owner edits to MongoDB Atlas (debounced)
  useEffect(() => {
    if (!isOwner) return;
    const timer = setTimeout(async () => {
      try {
        setDbStatus('saving');
        const res = await savePortfolioToDB(portfolioData, OWNER_PIN);
        setDbStatus(res?.saved ? 'saved' : 'local');
      } catch {
        setDbStatus('local');
      }
    }, 600);
    return () => clearTimeout(timer);
  }, [portfolioData, isOwner]);

  // Owner-only shortcut: Ctrl+Shift+E (or ?admin=1 in URL)
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('admin') === '1' && !isOwner) {
      setUnlockModalOpen(true);
    }

    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === 'e') {
        e.preventDefault();
        if (isOwner) {
          setEditorOpen((prev) => !prev);
        } else {
          setUnlockModalOpen(true);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOwner]);

  const handleUnlockSubmit = (e) => {
    e.preventDefault();
    if (pinInput === OWNER_PIN) {
      setIsOwner(true);
      sessionStorage.setItem(OWNER_KEY, '1');
      setUnlockModalOpen(false);
      setEditorOpen(true);
      setPinInput('');
      setPinError(false);
    } else {
      setPinError(true);
    }
  };

  const handleLockOwner = () => {
    setIsOwner(false);
    setEditorOpen(false);
    sessionStorage.removeItem(OWNER_KEY);
  };

  const handleReset = () => {
    setPortfolioData(DEFAULT_DATA);
    localStorage.removeItem(STORAGE_KEY);
  };

  return (
    <div className="min-h-screen flex flex-col relative selection:bg-indigo-500/30">
      <Navbar
        profile={portfolioData.profile}
        isDark={isDark}
        isOwner={isOwner}
        activeSection={activeSection}
        onActiveSectionChange={setActiveSection}
        onToggleTheme={() => setIsDark((d) => !d)}
        onOpenEditor={() => setEditorOpen(true)}
        onLockOwner={handleLockOwner}
      />
      <main className="flex-1">
        <div className="animate-fade-in-up">
          <Hero profile={portfolioData.profile} />
        </div>
        <Reveal delay={50}>
          <div className={activeSection === 'about' ? 'tab-anim-about' : ''}>
            <About profile={portfolioData.profile} />
          </div>
        </Reveal>
        <Reveal delay={80}>
          <div className={activeSection === 'skills' ? 'tab-anim-skills' : ''}>
            <Skills
              skills={portfolioData.skills}
              techPills={portfolioData.techPills}
            />
          </div>
        </Reveal>
        <Reveal delay={80}>
          <div className={activeSection === 'projects' ? 'tab-anim-projects' : ''}>
            <Projects projects={portfolioData.projects} />
          </div>
        </Reveal>
        <Reveal delay={80}>
          <div className={activeSection === 'timeline' ? 'tab-anim-timeline' : ''}>
            <Timeline timeline={portfolioData.timeline} />
          </div>
        </Reveal>
        <Reveal delay={80}>
          <div className={activeSection === 'contact' ? 'tab-anim-contact' : ''}>
            <Contact profile={portfolioData.profile} />
          </div>
        </Reveal>
      </main>
      <Reveal delay={50}>
        <Footer profile={portfolioData.profile} />
      </Reveal>
      <ScrollButton />

      {isOwner && (
        <PortfolioEditor
          isOpen={editorOpen}
          onClose={() => setEditorOpen(false)}
          data={portfolioData}
          onChange={setPortfolioData}
          onReset={handleReset}
          dbStatus={dbStatus}
        />
      )}

      {/* Owner Passcode Modal (hidden from public visitors) */}
      {unlockModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm"
          onClick={() => setUnlockModalOpen(false)}
        >
          <form
            onSubmit={handleUnlockSubmit}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-sm rounded-3xl glass bg-white/95 dark:bg-[#0c1020]/95 p-6 shadow-2xl space-y-4 relative"
          >
            <button
              type="button"
              onClick={() => setUnlockModalOpen(false)}
              aria-label="Close"
              className="absolute top-4 right-4 p-1.5 rounded-xl glass text-slate-500 hover:text-rose-500 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-3">
              <span className="p-2.5 rounded-xl bg-indigo-500/10 text-indigo-500">
                <Lock className="w-4 h-4" />
              </span>
              <div>
                <h3 className="font-bold text-base">Owner Access</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Enter your PIN to edit portfolio details.
                </p>
              </div>
            </div>

            <div className="space-y-1.5">
              <input
                type="password"
                autoFocus
                value={pinInput}
                onChange={(e) => {
                  setPinInput(e.target.value);
                  setPinError(false);
                }}
                placeholder="Enter PIN"
                className="w-full px-4 py-2.5 rounded-xl bg-white/80 dark:bg-white/[0.05] border border-slate-200 dark:border-white/10 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 text-sm font-mono"
              />
              {pinError && (
                <p className="text-xs text-rose-500 font-medium">
                  Incorrect PIN. Please try again.
                </p>
              )}
            </div>

            <button
              type="submit"
              className="w-full py-2.5 rounded-full font-semibold text-sm text-white bg-gradient-to-r from-indigo-500 to-cyan-500 hover:opacity-95 cursor-pointer"
            >
              Unlock Editor
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
