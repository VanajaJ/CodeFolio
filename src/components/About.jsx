import { ChevronRight } from 'lucide-react';
import { HERO_DEFAULT_IMAGE } from '../assets/projectAssets';

export default function About({ profile }) {
  const details = [
    { label: 'Name', value: profile.name },
    { label: 'Role', value: profile.role },
    { label: 'Website', value: profile.website || 'vanaja.dev' },
    { label: 'Degree', value: profile.degree || 'B.S. Computer Science' },
    { label: 'Phone', value: profile.phone || '+91 98765 43210' },
    { label: 'Email', value: profile.email },
    { label: 'City', value: profile.city || profile.location },
    { label: 'Freelance', value: profile.availability || 'Available' },
  ];

  return (
    <section id="about" className="pt-10 pb-8 sm:pt-14 sm:pb-12 scroll-mt-20">
      <div className="w-full px-5 sm:px-8 lg:px-12 space-y-8">
        {/* Top Header + Intro */}
        <div className="space-y-3 max-w-4xl">
          <span className="font-mono text-xs uppercase tracking-widest text-indigo-500 dark:text-indigo-400 font-semibold">
            01 / About Me
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
            About <span className="gradient-text">{profile.name}</span>
          </h2>
          <div className="w-12 h-1 rounded-full bg-gradient-to-r from-indigo-500 to-cyan-500" />
          <p className="text-slate-600 dark:text-slate-400 leading-relaxed pt-1">
            {profile.bio}
          </p>
        </div>

        {/* 2-Column Image + Details */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Image */}
          <div className="lg:col-span-4 min-w-0">
            <div className="relative group">
              <div className="absolute -inset-2 rounded-3xl bg-gradient-to-tr from-indigo-500/20 via-purple-500/15 to-cyan-500/20 blur-2xl opacity-75 group-hover:opacity-100 transition-opacity pointer-events-none" />
              <div className="relative rounded-2xl glass overflow-hidden">
                <img
                  src={HERO_DEFAULT_IMAGE}
                  alt={`${profile.name} workspace`}
                  className="w-full aspect-square object-cover group-hover:scale-[1.03] transition-transform duration-700 ease-out"
                />
              </div>
            </div>
          </div>

          {/* Right Role + 2-Col Details Grid */}
          <div className="lg:col-span-8 min-w-0 space-y-5">
            <div className="space-y-2">
              <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
                {profile.role}.
              </h3>
              <p className="italic text-sm sm:text-base text-slate-600 dark:text-slate-400">
                {profile.tagline}
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-x-8 gap-y-3.5 py-2">
              {details.map((item) => (
                <div
                  key={item.label}
                  className="flex items-center gap-2 text-sm sm:text-base"
                >
                  <ChevronRight className="w-4 h-4 text-indigo-500 shrink-0" />
                  <span className="font-semibold text-slate-800 dark:text-slate-200">
                    {item.label}:
                  </span>
                  <span className="text-slate-600 dark:text-slate-400 truncate">
                    {item.value}
                  </span>
                </div>
              ))}
            </div>

            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
              Dedicated to writing clean, maintainable code and crafting intuitive, high-performance web interfaces. Always eager to collaborate on modern full-stack products, design systems, and impactful developer tools.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
