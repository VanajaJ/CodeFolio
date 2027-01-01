import { useState, useEffect } from 'react';
import { ExternalLink, X, CheckCircle2, ArrowUpRight } from 'lucide-react';
import { GithubIcon } from './BrandIcons';
import { PROJECT_CATEGORIES } from '../data/portfolioData';

export default function Projects({ projects }) {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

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

        {/* Project Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              onClick={() => setSelectedProject(project)}
              className="group glass glass-hover rounded-2xl p-6 flex flex-col justify-between cursor-pointer"
            >
              <div className="space-y-4">
                {/* Visual Banner */}
                <div
                  className={`h-36 rounded-xl bg-gradient-to-br ${project.gradient} border border-white/10 p-4 flex flex-col justify-between relative overflow-hidden`}
                >
                  {project.image && (
                    <img
                      src={project.image}
                      alt={project.title}
                      className="absolute inset-0 w-full h-full object-cover opacity-85 group-hover:scale-105 transition-transform duration-500"
                    />
                  )}
                  <div className="flex items-center justify-between relative z-10">
                    <span className="px-2.5 py-1 rounded-lg text-[11px] font-mono font-medium bg-white/70 dark:bg-black/40 backdrop-blur-md text-slate-800 dark:text-slate-200">
                      {project.category}
                    </span>
                    <span className="font-mono text-xs text-slate-600 dark:text-slate-300 bg-white/60 dark:bg-black/40 backdrop-blur-md px-2 py-0.5 rounded-md">
                      {project.year}
                    </span>
                  </div>
                  <div className="flex items-center justify-between relative z-10">
                    <span className="font-mono text-xs text-slate-700 dark:text-slate-200 opacity-80 bg-white/60 dark:bg-black/40 backdrop-blur-md px-2 py-0.5 rounded-md">
                      /{project.id}
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-slate-700 dark:text-slate-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </div>
                </div>

                {/* Info */}
                <div>
                  <h3 className="text-lg font-bold group-hover:text-indigo-500 dark:group-hover:text-indigo-400 transition-colors">
                    {project.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400 leading-relaxed line-clamp-2">
                    {project.shortDesc}
                  </p>
                </div>
              </div>

              {/* Tech Tags */}
              <div className="mt-5 pt-4 border-t border-slate-200/70 dark:border-white/[0.06] flex flex-wrap gap-1.5">
                {project.tech.slice(0, 3).map((t) => (
                  <span
                    key={t}
                    className="px-2.5 py-0.5 rounded-md text-xs font-mono bg-slate-200/70 dark:bg-white/[0.06] text-slate-700 dark:text-slate-300"
                  >
                    {t}
                  </span>
                ))}
                {project.tech.length > 3 && (
                  <span className="px-2 py-0.5 rounded-md text-xs font-mono text-slate-500 dark:text-slate-400">
                    +{project.tech.length - 3}
                  </span>
                )}
              </div>
            </article>
          ))}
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
