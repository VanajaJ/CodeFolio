import { useState } from 'react';
import { Briefcase, GraduationCap } from 'lucide-react';

const FILTERS = ['All', 'Experience', 'Education'];

export default function Timeline({ timeline }) {
  const [filter, setFilter] = useState('All');

  const items =
    filter === 'All'
      ? timeline
      : timeline.filter((item) => item.type === filter);

  return (
    <section id="timeline" className="py-5 sm:py-6 scroll-mt-20">
      <div className="w-full px-5 sm:px-8 lg:px-12 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div className="space-y-3">
            <span className="font-mono text-xs uppercase tracking-widest text-indigo-500 dark:text-indigo-400 font-semibold">
              04 / Journey
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
              Experience &amp; <span className="gradient-text">education</span>
            </h2>
          </div>

          <div className="flex gap-2">
            {FILTERS.map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setFilter(f)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all cursor-pointer ${
                  filter === f
                    ? 'bg-gradient-to-r from-indigo-500 to-cyan-500 text-white shadow-md shadow-indigo-500/20'
                    : 'glass text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        {/* Timeline List */}
        <div className="relative pl-6 sm:pl-8 border-l border-slate-200 dark:border-white/10 space-y-6">
          {items.map((item) => {
            const isExp = item.type === 'Experience';
            return (
              <div key={item.id} className="relative">
                {/* Node Dot */}
                <span
                  className={`absolute -left-[33px] sm:-left-[41px] top-6 w-4 h-4 rounded-full ring-4 ring-slate-50 dark:ring-[#070913] ${
                    isExp
                      ? 'bg-gradient-to-r from-indigo-500 to-purple-500'
                      : 'bg-gradient-to-r from-cyan-500 to-emerald-500'
                  }`}
                />

                <div className="glass glass-hover rounded-2xl p-6 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <span
                        className={`p-2 rounded-xl ${
                          isExp
                            ? 'bg-indigo-500/10 text-indigo-500'
                            : 'bg-cyan-500/10 text-cyan-500'
                        }`}
                      >
                        {isExp ? (
                          <Briefcase className="w-4 h-4" />
                        ) : (
                          <GraduationCap className="w-4 h-4" />
                        )}
                      </span>
                      <div>
                        <h3 className="font-bold text-lg leading-tight">
                          {item.role}
                        </h3>
                        <p className="text-sm font-medium text-indigo-600 dark:text-indigo-400">
                          {item.org}
                        </p>
                      </div>
                    </div>

                    <span className="px-3 py-1 rounded-lg text-xs font-mono glass text-slate-600 dark:text-slate-300">
                      {item.period}
                    </span>
                  </div>

                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {item.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-0.5 rounded-md text-xs font-mono bg-slate-200/70 dark:bg-white/[0.06] text-slate-700 dark:text-slate-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
