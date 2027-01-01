import { ArrowRight, Mail, Code2, Rocket, Cpu } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './BrandIcons';
import { useState, useEffect, useRef } from 'react';

function AnimatedStatValue({ value, duration = 1400 }) {
  const match = String(value).match(/^([^0-9]*)(\d+)(.*)$/);
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true);
        } else {
          setStarted(false);
          setCount(0);
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [value]);

  useEffect(() => {
    if (!started || !match) return;
    const target = parseInt(match[2], 10);
    if (target === 0) {
      setCount(0);
      return;
    }

    let rafId;
    const startTime = performance.now();

    const step = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));
      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [started, value, duration]);

  if (!match) {
    return (
      <span
        ref={ref}
        className={`inline-block transition-transform duration-500 ${
          started ? 'scale-100 opacity-100' : 'scale-75 opacity-0'
        }`}
      >
        {value}
      </span>
    );
  }

  const [, prefix, , suffix] = match;
  return (
    <span ref={ref}>
      {prefix}
      {started ? count : 0}
      {suffix}
    </span>
  );
}

const STAT_STYLES = [
  {
    icon: Code2,
    iconBg: 'bg-indigo-500/15 text-indigo-600 dark:text-indigo-400',
  },
  {
    icon: Rocket,
    iconBg: 'bg-purple-500/15 text-purple-600 dark:text-purple-400',
  },
  {
    icon: Cpu,
    iconBg: 'bg-cyan-500/15 text-cyan-600 dark:text-cyan-400',
  },
];

export default function Hero({ profile }) {
  const heroTextRef = useRef(null);
  const [heroVisible, setHeroVisible] = useState(false);

  useEffect(() => {
    const el = heroTextRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setHeroVisible(entry.isIntersecting);
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="top"
      className="relative pt-24 pb-8 sm:pt-28 sm:pb-10 lg:min-h-[78vh] flex flex-col justify-center overflow-hidden"
    >
      {/* Ambient Gradient Orbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 w-96 h-96 rounded-full bg-indigo-500/20 dark:bg-indigo-500/15 blur-3xl animate-float-slow"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-24 -right-24 w-96 h-96 rounded-full bg-cyan-500/20 dark:bg-cyan-500/15 blur-3xl animate-float-slower"
      />

      <div className="w-full px-5 sm:px-8 lg:px-12 relative">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Copy - Entire block animates left-to-right on load & scroll */}
          <div
            ref={heroTextRef}
            className={`lg:col-span-7 min-w-0 space-y-6 transition-all duration-700 ease-out will-change-transform ${
              heroVisible
                ? 'opacity-100 translate-x-0'
                : 'opacity-0 -translate-x-12'
            }`}
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass text-xs font-medium text-slate-700 dark:text-slate-300">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span>{profile.availability}</span>
              <span className="text-slate-400 dark:text-slate-500">·</span>
              <span className="font-mono text-indigo-600 dark:text-indigo-400">
                {profile.handle}
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.1]">
              Hi, I&apos;m{' '}
              <span className="gradient-text">{profile.name}</span>.
              <br />
              <span className="inline-block text-slate-700 dark:text-slate-200 font-bold text-3xl sm:text-4xl lg:text-5xl">
                {profile.role}
              </span>
            </h1>

            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-400 max-w-xl leading-relaxed">
              {profile.tagline}
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold text-white bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-500 shadow-lg shadow-indigo-500/25 hover:opacity-95 hover:-translate-y-0.5 transition-all"
              >
                Explore Projects
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold glass glass-hover text-slate-800 dark:text-slate-100"
              >
                Get in Touch
              </a>
            </div>

            {/* Social Row */}
            <div className="flex items-center gap-3 pt-2">
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="w-10 h-10 flex items-center justify-center rounded-full glass glass-hover text-slate-600 dark:text-slate-300 cursor-pointer"
              >
                <GithubIcon className="w-4 h-4" />
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="w-10 h-10 flex items-center justify-center rounded-full glass glass-hover text-slate-600 dark:text-slate-300 cursor-pointer"
              >
                <LinkedinIcon className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${profile.email}`}
                aria-label="Email"
                className="w-10 h-10 flex items-center justify-center rounded-full glass glass-hover text-slate-600 dark:text-slate-300 cursor-pointer"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Right Transparent Cutout / Hero Image */}
          <div className="lg:col-span-5 min-w-0 flex justify-center lg:justify-center lg:pr-10">
            <div className="relative group w-fit max-w-full">
              <div className="absolute -inset-4 rounded-full bg-gradient-to-tr from-indigo-500/25 via-purple-500/20 to-cyan-500/25 blur-3xl opacity-80 group-hover:opacity-100 transition-opacity pointer-events-none" />
              <img
                src={profile.heroImage || '/hero-illustration.jpg'}
                alt={`${profile.name} developer portrait`}
                style={{
                  maskImage: 'linear-gradient(to bottom, black 82%, transparent 100%)',
                  WebkitMaskImage: 'linear-gradient(to bottom, black 82%, transparent 100%)',
                }}
                className="relative block max-h-[420px] sm:max-h-[480px] lg:max-h-[540px] w-auto max-w-full object-contain drop-shadow-[0_18px_30px_rgba(79,70,229,0.2)] group-hover:scale-[1.02] transition-transform duration-700 ease-out"
              />
            </div>
          </div>
        </div>

        {/* Stats Strip */}
        <div className="mt-8 sm:mt-10 grid grid-cols-1 sm:grid-cols-3 gap-6">
          {profile.stats.map((stat, idx) => {
            const style = STAT_STYLES[idx % STAT_STYLES.length];
            const Icon = style.icon;
            return (
              <div
                key={stat.label}
                className="glass glass-hover rounded-2xl p-6 text-center flex flex-col items-center gap-2.5"
              >
                <span
                  className={`w-11 h-11 rounded-full flex items-center justify-center ${style.iconBg}`}
                >
                  <Icon className="w-5 h-5" />
                </span>
                <div className="text-3xl sm:text-4xl font-extrabold tracking-tight gradient-text">
                  <AnimatedStatValue value={stat.value} />
                </div>
                <div className="text-sm font-semibold text-slate-800 dark:text-slate-100">
                  {stat.label}
                </div>
                {stat.subtext && (
                  <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 max-w-xs leading-relaxed">
                    {stat.subtext}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
