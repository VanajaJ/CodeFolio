import { useState, useEffect, useRef } from 'react';
import {
  ExternalLink,
  X,
  CheckCircle2,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { GithubIcon } from './BrandIcons';
import { PROJECT_CATEGORIES } from '../data/portfolioData';

export default function Projects({ projects }) {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);
  const [isPaused, setIsPaused] = useState(false);
  const sliderRef = useRef(null);

  const filteredProjects =
    activeCategory === 'All'
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Reset slider position when category changes
  useEffect(() => {
    if (sliderRef.current) {
      sliderRef.current.scrollTo({ left: 0, behavior: 'smooth' });
    }
  }, [activeCategory]);

  const slideBy = (direction) => {
    const el = sliderRef.current;
    if (!el) return;
    const firstCard = el.querySelector('article');
    const step = firstCard ? firstCard.offsetWidth + 20 : 280;

    if (direction === 1 && el.scrollLeft + el.clientWidth >= el.scrollWidth - 8) {
      el.scrollTo({ left: 0, behavior: 'smooth' });
    } else if (direction === -1 && el.scrollLeft <= 8) {
      el.scrollTo({ left: el.scrollWidth, behavior: 'smooth' });
    } else {
      el.scrollBy({ left: direction * step, behavior: 'smooth' });
    }
  };

  // Smooth auto-slide animation (pauses on hover or when modal is open)
  useEffect(() => {
    if (isPaused || selectedProject || filteredProjects.length <= 1) return;
    const timer = setInterval(() => {
      slideBy(1);
    }, 3200);
    return () => clearInterval(timer);
  }, [isPaused, selectedProject, filteredProjects.length]);

  return (
    <section id="projects" className="py-5 sm:py-6 scroll-mt-20">
      <div className="w-full px-5 sm:px-8 lg:px-12 space-y-6">
        {/* Header & Filter */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3 max-w-xl">
            <span className="font-mono text-xs uppercase tracking-widest text-indigo-500 dark:text-indigo-400 font-semibold">
              03 / Selected Work
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
              Featured <span className="gradient-text">projects</span>
            </h2>
            <p className="text-slate-600 dark:text-slate-400">
              Click any project card to inspect architecture highlights, tech stack, and links.
            </p>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {PROJECT_CATEGORIES.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all cursor-pointer ${
                    active
                      ? 'bg-gradient-to-r from-indigo-500 to-cyan-500 text-white shadow-md shadow-indigo-500/20'
                      : 'glass text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Single-Row Staggered Slider: 2 mobile, 3 tablet, 5 desktop */}
        <div
          className="relative"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {/* Slider Controls */}
          <div className="flex items-center justify-end gap-2 mb-4">
            <button
              type="button"
              onClick={() => slideBy(-1)}
              aria-label="Previous project"
              className="w-9 h-9 rounded-full glass glass-hover flex items-center justify-center text-slate-700 dark:text-slate-200 cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => slideBy(1)}
              aria-label="Next project"
              className="w-9 h-9 rounded-full glass glass-hover flex items-center justify-center text-slate-700 dark:text-slate-200 cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div
            ref={sliderRef}
            className="flex gap-4 sm:gap-5 overflow-x-auto no-scrollbar scroll-smooth snap-x snap-mandatory pb-4 items-start"
          >
            {filteredProjects.map((project, idx) => (
              <article
                key={project.id}
                onClick={() => setSelectedProject(project)}
                className={`group shrink-0 snap-start w-[calc(50%-8px)] md:w-[calc(33.333%-14px)] lg:w-[calc(20%-16px)] cursor-pointer space-y-2.5 transition-transform duration-300 hover:-translate-y-1 ${
                  idx % 2 === 1 ? 'lg:mt-10' : ''
                }`}
              >
              {/* Compact Rounded Visual Card */}
              <div
                className={`relative aspect-[4/5] w-full rounded-2xl overflow-hidden bg-gradient-to-br ${project.gradient} border border-slate-200/60 dark:border-white/10 shadow-md shadow-slate-900/5 dark:shadow-black/30`}
              >
                {project.image ? (
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                  />
                ) : (
                  <div className="w-full h-full p-3.5 sm:p-4 flex flex-col justify-between">
                    <div className="flex items-center justify-between gap-1">
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-medium bg-white/75 dark:bg-black/40 backdrop-blur-md text-slate-800 dark:text-slate-200 truncate">
                        {project.category}
                      </span>
                      <span className="font-mono text-[10px] text-slate-700 dark:text-slate-300 bg-white/60 dark:bg-black/35 backdrop-blur-md px-2 py-0.5 rounded-full shrink-0">
                        {project.year}
                      </span>
                    </div>

                    <div className="space-y-1.5">
                      <div className="flex flex-wrap gap-1">
                        {project.tech.slice(0, 2).map((t) => (
                          <span
                            key={t}
                            className="px-2 py-0.5 rounded-full text-[10px] font-mono bg-white/70 dark:bg-black/40 backdrop-blur-md text-slate-800 dark:text-slate-200"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                      <div className="flex items-center justify-between pt-0.5">
                        <span className="font-mono text-[10px] text-slate-700 dark:text-slate-200 opacity-85 truncate">
                          /{project.id}
                        </span>
                        <span className="w-7 h-7 rounded-full bg-white/80 dark:bg-black/45 backdrop-blur-md flex items-center justify-center text-slate-800 dark:text-white group-hover:scale-110 transition-transform shrink-0">
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Minimalist Title & Subtitle Below */}
              <div className="px-0.5 space-y-0.5">
                <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-slate-100 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors truncate">
                  {project.title}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                  {project.category} · {project.year}
                </p>
              </div>
            </article>
          ))}
          </div>
        </div>
      </div>

      {/* Project Detail Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl glass bg-white/95 dark:bg-[#0c1020]/95 p-5 sm:p-8 shadow-2xl space-y-6"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedProject(null)}
              aria-label="Close modal"
              className="absolute top-5 right-5 p-2 rounded-full glass text-slate-600 dark:text-slate-300 hover:text-rose-500 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="space-y-2 pr-10">
              <div className="flex items-center gap-2.5">
                <span className="px-3 py-1 rounded-lg text-xs font-mono font-medium bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
                  {selectedProject.category}
                </span>
                <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                  {selectedProject.year}
                </span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold">
                {selectedProject.title}
              </h3>
            </div>

            {selectedProject.image && (
              <div className="rounded-2xl overflow-hidden border border-slate-200/70 dark:border-white/10 max-h-64">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className="w-full h-full object-cover"
                />
              </div>
            )}

            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
              {selectedProject.fullDesc}
            </p>

            {/* Highlights */}
            <div className="space-y-2.5">
              <h4 className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Key Highlights
              </h4>
              <ul className="space-y-2">
                {selectedProject.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Tech Stack */}
            <div className="flex flex-wrap gap-2">
              {selectedProject.tech.map((t) => (
                <span
                  key={t}
                  className="px-3 py-1 rounded-lg text-xs font-mono glass text-slate-700 dark:text-slate-200"
                >
                  {t}
                </span>
              ))}
            </div>

            {/* Links */}
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={selectedProject.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold text-white bg-gradient-to-r from-indigo-500 to-cyan-500 hover:opacity-95 transition-opacity"
              >
                Live Preview
                <ExternalLink className="w-4 h-4" />
              </a>
              <a
                href={selectedProject.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold glass glass-hover text-slate-800 dark:text-slate-100"
              >
                Source Code
                <GithubIcon className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
