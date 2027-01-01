import { Code2, Layers, Zap, MapPin } from 'lucide-react';

const PILLARS = [
  {
    icon: Code2,
    title: 'Clean Architecture',
    desc: 'Modular, maintainable codebases with predictable state and strong typing.',
    color: 'text-indigo-500 bg-indigo-500/10',
  },
  {
    icon: Layers,
    title: 'Thoughtful UI/UX',
    desc: 'Minimalist layouts, accessible interactions, and subtle glassmorphic depth.',
    color: 'text-purple-500 bg-purple-500/10',
  },
  {
    icon: Zap,
    title: 'Performance First',
    desc: 'Fast initial loads, optimized bundles, and smooth 60fps transitions.',
    color: 'text-cyan-500 bg-cyan-500/10',
  },
];

export default function About({ profile }) {
  return (
    <section id="about" className="pt-10 pb-6 sm:pt-14 sm:pb-8 scroll-mt-20">
      <div className="w-full px-5 sm:px-8 lg:px-12">
        <div className="grid lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-4">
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
            <div className="inline-flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400 pt-2">
              <MapPin className="w-4 h-4 text-indigo-500" />
              <span>{profile.location}</span>
            </div>
          </div>

          <div className="lg:col-span-7 grid sm:grid-cols-3 gap-4">
            {PILLARS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="glass glass-hover rounded-2xl p-6 flex flex-col gap-4"
                >
                  <div
                    className={`w-11 h-11 rounded-xl flex items-center justify-center ${item.color}`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-base mb-1.5">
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
        </div>
      </div>
    </section>
  );
}
