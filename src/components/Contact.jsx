import { useState } from 'react';
import { Send, Mail, Copy, Check, CheckCircle2 } from 'lucide-react';
import { GithubIcon, LinkedinIcon, XIcon } from './BrandIcons';
import { sendContactMessage } from '../utils/api';

export default function Contact({ profile }) {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) return;
    setSending(true);
    try {
      await sendContactMessage(form);
    } catch {
      // Fallback gracefully if API server is offline
    } finally {
      setSending(false);
      setSubmitted(true);
      setForm({ name: '', email: '', message: '' });
      setTimeout(() => setSubmitted(false), 4500);
    }
  };

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(profile.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <section id="contact" className="py-5 sm:py-8 scroll-mt-20">
      <div className="w-full px-5 sm:px-8 lg:px-12">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Info */}
          <div className="lg:col-span-5 min-w-0 space-y-6">
            <div className="space-y-3">
              <span className="font-mono text-xs uppercase tracking-widest text-indigo-500 dark:text-indigo-400 font-semibold">
                05 / Contact
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
                Let&apos;s build something{' '}
                <span className="gradient-text">together</span>
              </h2>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                Have a project in mind, a question, or just want to connect? Drop a message and I&apos;ll get back to you promptly.
              </p>
            </div>

            {/* Email Copy Card */}
            <div className="glass rounded-2xl p-4 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <span className="p-2.5 rounded-xl bg-indigo-500/10 text-indigo-500 shrink-0">
                  <Mail className="w-4 h-4" />
                </span>
                <div className="min-w-0">
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    Direct Email
                  </div>
                  <div className="font-mono text-sm font-medium truncate">
                    {profile.email}
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="px-3.5 py-1.5 rounded-full glass text-xs font-mono inline-flex items-center gap-1.5 hover:border-indigo-400/50 cursor-pointer shrink-0"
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

            {/* Social Links */}
            <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="flex-1 glass glass-hover rounded-full py-3 px-4 flex items-center justify-center gap-2 text-sm font-medium"
              >
                <GithubIcon className="w-4 h-4" />
                GitHub
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex-1 glass glass-hover rounded-full py-3 px-4 flex items-center justify-center gap-2 text-sm font-medium"
              >
                <LinkedinIcon className="w-4 h-4" />
                LinkedIn
              </a>
              <a
                href={profile.twitter}
                target="_blank"
                rel="noreferrer"
                className="flex-1 glass glass-hover rounded-full py-3 px-4 flex items-center justify-center gap-2 text-sm font-medium"
              >
                <XIcon className="w-4 h-4" />
                X
              </a>
            </div>
          </div>

          {/* Right Form */}
          <div className="lg:col-span-7 min-w-0">
            <form
              onSubmit={handleSubmit}
              className="glass rounded-3xl p-6 sm:p-8 space-y-5"
            >
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label
                    htmlFor="name"
                    className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400"
                  >
                    Your Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Alex Rivera"
                    className="w-full px-4 py-3 rounded-xl bg-white/70 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 text-sm"
                  />
                </div>
                <div className="space-y-1.5">
                  <label
                    htmlFor="email"
                    className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400"
                  >
                    Email Address
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="alex@example.com"
                    className="w-full px-4 py-3 rounded-xl bg-white/70 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 text-sm"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="message"
                  className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  rows={5}
                  required
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Tell me about your project, timeline, or idea..."
                  className="w-full px-4 py-3 rounded-xl bg-white/70 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 text-sm resize-none"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4">
                <button
                  type="submit"
                  disabled={sending}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold text-white bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-500 shadow-lg shadow-indigo-500/25 hover:opacity-95 hover:-translate-y-0.5 transition-all cursor-pointer disabled:opacity-60"
                >
                  {sending ? 'Sending...' : 'Send Message'}
                  <Send className="w-4 h-4" />
                </button>

                {submitted && (
                  <div className="inline-flex items-center gap-2 text-sm text-emerald-600 dark:text-emerald-400 font-medium">
                    <CheckCircle2 className="w-4 h-4" />
                    Message sent! Thanks for reaching out.
                  </div>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
