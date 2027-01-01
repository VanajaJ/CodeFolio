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
        <div className="space-y-3 w-full">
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
          {/* Left Image with Offset Layered Shadow */}
          <div className="lg:col-span-4 min-w-0 pr-4 pb-4">
            <div className="relative group">
              <div
                aria-hidden="true"
                className="absolute inset-0 translate-x-4 translate-y-4 rounded-xl bg-slate-950 dark:bg-gradient-to-br dark:from-indigo-500 dark:to-cyan-500 transition-transform duration-500 group-hover:translate-x-5 group-hover:translate-y-5"
              />
              <div className="relative rounded-xl overflow-hidden shadow-xl transition-transform duration-500 group-hover:-translate-x-1 group-hover:-translate-y-1">
                <img
                  src={HERO_DEFAULT_IMAGE}
                  alt={`${profile.name} workspace`}
                  className="w-full aspect-[4/3] object-cover"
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
