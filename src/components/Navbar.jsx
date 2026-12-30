import { useState, useEffect } from 'react';
import {
  Moon,
  Sun,
  Menu,
  X,
  Terminal,
  Pencil,
  Lock,
  User,
  Code2,
  FolderGit2,
  Briefcase,
  Mail,
  ExternalLink,
} from 'lucide-react';

const NAV_LINKS = [
  {
    id: 'about',
    label: 'About',
    href: '#about',
    icon: User,
    activeClass:
      'bg-indigo-500/15 text-indigo-600 dark:text-indigo-400 border-indigo-500/40 shadow-sm shadow-indigo-500/15',
  },
  {
    id: 'skills',
    label: 'Skills',
    href: '#skills',
    icon: Code2,
    activeClass:
      'bg-cyan-500/15 text-cyan-600 dark:text-cyan-400 border-cyan-500/40 shadow-sm shadow-cyan-500/15',
  },
  {
    id: 'projects',
    label: 'Projects',
    href: '#projects',
    icon: FolderGit2,
    activeClass:
      'bg-purple-500/15 text-purple-600 dark:text-purple-400 border-purple-500/40 shadow-sm shadow-purple-500/15',
  },
  {
    id: 'timeline',
    label: 'Experience',
    href: '#timeline',
    icon: Briefcase,
    activeClass:
      'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border-emerald-500/40 shadow-sm shadow-emerald-500/15',
  },
  {
    id: 'contact',
    label: 'Contact',
    href: '#contact',
    icon: Mail,
    activeClass:
      'bg-rose-500/15 text-rose-600 dark:text-rose-400 border-rose-500/40 shadow-sm shadow-rose-500/15',
  },
];

export default function Navbar({
  profile,
  isDark,
  isOwner,
  onToggleTheme,
  onOpenEditor,
  onLockOwner,
}) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('about');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);

      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 40;
      if (atBottom) {
        setActiveSection('contact');
        return;
      }

      let current = 'about';
      for (const link of NAV_LINKS) {
        const el = document.getElementById(link.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 150) {
            current = link.id;
          }
        }
      }
      setActiveSection(current);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToSection = (id) => {
    setActiveSection(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? 'py-3' : 'py-5'
      }`}
    >
      <div className="w-full px-5 sm:px-8 lg:px-12">
        <nav
          className={`flex items-center justify-between px-4 sm:px-6 py-3 rounded-2xl transition-all duration-300 ${
            scrolled
              ? 'glass shadow-lg shadow-slate-900/5 dark:shadow-black/40'
              : 'bg-transparent border border-transparent'
          }`}
        >
          {/* Logo */}
          <a
            href="#top"
            className="flex items-center gap-2.5 group focus:outline-none"
          >
            <span className="flex items-center justify-center w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-cyan-500 text-white shadow-md shadow-indigo-500/25 group-hover:scale-105 transition-transform">
              <Terminal className="w-4 h-4" />
            </span>
            <span className="font-bold tracking-tight text-lg">
              {profile.name}
              <span className="gradient-text">.folio</span>
            </span>
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1.5">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              const Icon = link.icon;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setActiveSection(link.id)}
                  className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm transition-all border ${
                    isActive
                      ? `${link.activeClass} font-semibold`
                      : 'text-slate-600 dark:text-slate-300 font-medium hover:text-slate-900 dark:hover:text-white hover:bg-slate-200/60 dark:hover:bg-white/[0.06] border-transparent'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{link.label}</span>
                </a>
              );
            })}
            <a
              href="https://thecodefolio.vercel.app/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold bg-amber-500/15 text-amber-600 dark:text-amber-400 border border-amber-500/40 shadow-sm shadow-amber-500/15 hover:bg-amber-500/25 transition-all"
            >
              <span>CodeFolio</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2">
            {isOwner && (
              <>
                <button
                  type="button"
                  onClick={onOpenEditor}
                  aria-label="Customize portfolio"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full glass hover:border-indigo-400/50 text-xs font-semibold text-slate-700 dark:text-slate-200 transition-all cursor-pointer"
                >
                  <Pencil className="w-3.5 h-3.5 text-indigo-500" />
                  <span className="hidden sm:inline">Edit Details</span>
                </button>
                <button
                  type="button"
                  onClick={onLockOwner}
                  aria-label="Lock editor"
                  title="Lock & hide edit button"
                  className="p-2.5 rounded-full glass hover:border-rose-400/50 text-slate-600 dark:text-slate-300 hover:text-rose-500 transition-all cursor-pointer"
                >
                  <Lock className="w-3.5 h-3.5" />
                </button>
              </>
            )}

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label="Toggle color theme"
              className="p-2.5 rounded-full glass hover:border-indigo-400/50 text-slate-700 dark:text-slate-200 transition-all cursor-pointer"
            >
              {isDark ? (
                <Sun className="w-4 h-4 text-amber-400" />
              ) : (
                <Moon className="w-4 h-4 text-indigo-600" />
              )}
            </button>

            <a
              href="#contact"
              onClick={() => scrollToSection('contact')}
              className="hidden sm:inline-flex items-center px-5 py-2 rounded-full text-sm font-semibold text-white bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-500 hover:opacity-95 shadow-md shadow-indigo-500/20 transition-all"
            >
              Hire Me
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              className="md:hidden p-2.5 rounded-full glass text-slate-700 dark:text-slate-200 cursor-pointer"
            >
              {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </nav>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="md:hidden mt-2 p-4 rounded-2xl glass flex flex-col gap-1.5">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              const Icon = link.icon;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => {
                    setActiveSection(link.id);
                    setMobileOpen(false);
                  }}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-sm transition-colors border ${
                    isActive
                      ? `${link.activeClass} font-semibold`
                      : 'text-slate-700 dark:text-slate-200 font-medium hover:bg-slate-200/60 dark:hover:bg-white/[0.06] border-transparent'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{link.label}</span>
                </a>
              );
            })}
            <a
              href="https://thecodefolio.vercel.app/"
              target="_blank"
              rel="noreferrer"
              onClick={() => setMobileOpen(false)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-semibold bg-amber-500/15 text-amber-600 dark:text-amber-400 border border-amber-500/40 transition-colors"
            >
              <ExternalLink className="w-4 h-4" />
              <span>CodeFolio</span>
            </a>
            <a
              href="#contact"
              onClick={() => {
                setActiveSection('contact');
                setMobileOpen(false);
              }}
              className="sm:hidden mt-2 px-4 py-2.5 rounded-full text-center text-sm font-semibold text-white bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-500"
            >
              Hire Me
            </a>
          </div>
        )}
      </div>
    </header>
  );
}
