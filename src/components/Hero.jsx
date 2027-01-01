import { ArrowRight, Mail, Sparkles, Copy, Check } from 'lucide-react';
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

export default function Hero({ profile }) {
  const [copied, setCopied] = useState(false);

  const handleCopySnippet = () => {
    navigator.clipboard?.writeText(`npx degit vanaja-dev/codefolio`);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <section
      id="top"
      className="relative pt-20 pb-6 sm:pt-24 sm:pb-6 overflow-hidden"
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
          {/* Left Copy */}
          <div className="lg:col-span-7 min-w-0 space-y-6">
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
              <span className="text-slate-700 dark:text-slate-200 font-bold text-3xl sm:text-4xl lg:text-5xl">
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

          {/* Right Glassmorphic Code Card */}
          <div className="lg:col-span-5 min-w-0">
            <div className="relative">
              <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-indigo-500/30 via-purple-500/30 to-cyan-500/30 blur-xl opacity-70" />
              <div className="relative rounded-2xl glass overflow-hidden">
                {/* Window Bar */}
                <div className="flex items-center justify-between px-4 py-3 border-b border-slate-200/70 dark:border-white/[0.08] bg-slate-100/60 dark:bg-white/[0.02]">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-rose-400/90" />
                    <span className="w-3 h-3 rounded-full bg-amber-400/90" />
                    <span className="w-3 h-3 rounded-full bg-emerald-400/90" />
                    <span className="ml-2 font-mono text-xs text-slate-500 dark:text-slate-400">
                      developer.config.ts
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopySnippet}
                    className="inline-flex items-center gap-1 text-xs font-mono text-slate-500 hover:text-indigo-500 dark:text-slate-400 dark:hover:text-indigo-400 transition-colors cursor-pointer"
                    title="Copy command"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-500" />
                        <span className="text-emerald-500">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Code Body */}
                <div className="p-5 font-mono text-xs sm:text-sm leading-relaxed overflow-x-auto">
                  <pre className="text-slate-700 dark:text-slate-300">
                    <code>
                      <span className="text-purple-600 dark:text-purple-400">const</span>{' '}
                      <span className="text-cyan-600 dark:text-cyan-300">developer</span> = {'{\n'}
                      {'  '}name:{' '}
                      <span className="text-emerald-600 dark:text-emerald-400">&quot;{profile.name}&quot;</span>,{'\n'}
                      {'  '}role:{' '}
                      <span className="text-emerald-600 dark:text-emerald-400">&quot;{profile.role}&quot;</span>,{'\n'}
                      {'  '}stack: [
                      <span className="text-amber-600 dark:text-amber-300">&quot;React&quot;</span>,{' '}
                      <span className="text-amber-600 dark:text-amber-300">&quot;TypeScript&quot;</span>,{' '}
                      <span className="text-amber-600 dark:text-amber-300">&quot;Node.js&quot;</span>],{'\n'}
                      {'  '}focus:{' '}
                      <span className="text-emerald-600 dark:text-emerald-400">&quot;Clean UI &amp; Scalable APIs&quot;</span>,{'\n'}
                      {'  '}available: <span className="text-indigo-600 dark:text-indigo-400">true</span>,{'\n'}
                      {'};'}
                    </code>
                  </pre>
                </div>

                {/* Footer Badge */}
                <div className="px-5 py-3 border-t border-slate-200/70 dark:border-white/[0.08] flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                  <span className="inline-flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-indigo-500" />
                    React + Vite + Tailwind
                  </span>
                  <span className="font-mono">v2026.1</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Strip */}
        <div className="mt-6 sm:mt-8 grid grid-cols-2 sm:grid-cols-4 gap-4">
          {profile.stats.map((stat) => (
            <div
              key={stat.label}
              className="glass glass-hover rounded-2xl p-5 text-center"
            >
              <div className="text-2xl sm:text-3xl font-extrabold gradient-text">
                <AnimatedStatValue value={stat.value} />
              </div>
              <div className="mt-1 text-xs sm:text-sm font-medium text-slate-500 dark:text-slate-400">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
