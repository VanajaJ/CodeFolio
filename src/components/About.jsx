import { Code2, Layers, Zap, MapPin } from 'lucide-react';
import { HERO_DEFAULT_IMAGE } from '../assets/projectAssets';

const PILLARS = [
  {
    icon: Code2,
    title: 'Clean Architecture',
    desc: 'Modular, maintainable codebases with predictable state, strong typing, and scalable API design.',
    color: 'text-indigo-500 bg-indigo-500/10',
  },
  {
    icon: Layers,
    title: 'Thoughtful UI/UX',
    desc: 'Minimalist layouts, accessible interactions, and subtle glassmorphic depth across every screen.',
    color: 'text-purple-500 bg-purple-500/10',
  },
  {
    icon: Zap,
    title: 'Performance First',
    desc: 'Fast initial loads, optimized bundles, and smooth 60fps transitions on mobile and desktop.',
    color: 'text-cyan-500 bg-cyan-500/10',
  },
];

export default function About({ profile }) {
  return (
    <section id="about" className="pt-10 pb-6 sm:pt-14 sm:pb-10 scroll-mt-20">
      <div className="w-full px-5 sm:px-8 lg:px-12">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Image */}
          <div className="lg:col-span-5 min-w-0">
            <div className="relative group">
              <div className="absolute -inset-2 rounded-3xl bg-gradient-to-tr from-indigo-500/20 via-purple-500/15 to-cyan-500/20 blur-2xl opacity-75 group-hover:opacity-100 transition-opacity pointer-events-none" />
              <div className="relative rounded-3xl glass overflow-hidden">
                <img
                  src={HERO_DEFAULT_IMAGE}
                  alt="Developer workspace"
                  className="w-full aspect-[4/3] lg:aspect-[4/4] object-cover group-hover:scale-[1.03] transition-transform duration-700 ease-out"
                />
              </div>
            </div>
          </div>

          {/* Right Editorial Content */}
          <div className="lg:col-span-7 min-w-0 space-y-6">
            <div className="space-y-3">
              <span className="font-mono text-xs uppercase tracking-widest text-indigo-500 dark:text-indigo-400 font-semibold">
                01 / About Me
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
                Bridging engineering rigor with{' '}
                <span className="gradient-text">modern design</span>.
              </h2>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                {profile.bio}
              </p>
            </div>

            {/* Stacked Highlights */}
            <div className="space-y-5 pt-1">
              {PILLARS.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="flex items-start gap-4">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 mt-0.5 ${item.color}`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="space-y-1">
                      <h3 className="font-bold text-base text-slate-900 dark:text-slate-100">
                        {item.title}
                      </h3>
                      <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="inline-flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400 pt-1">
              <MapPin className="w-4 h-4 text-indigo-500" />
              <span>{profile.location}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
