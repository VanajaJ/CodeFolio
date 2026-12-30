export default function Footer({ profile }) {
  return (
    <footer className="border-t border-slate-200/70 dark:border-white/[0.08] py-8">
      <div className="w-full px-5 sm:px-8 lg:px-12 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-500 dark:text-slate-400">
        <p>
          © {new Date().getFullYear()} <span className="font-semibold text-slate-700 dark:text-slate-200">{profile.name}</span>. Built with React, Vite &amp; Tailwind CSS.
        </p>
      </div>
    </footer>
  );
}
