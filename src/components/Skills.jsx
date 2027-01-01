export default function Skills({ skills, techPills }) {
  return (
    <section
      id="skills"
      className="py-8 sm:py-12 lg:min-h-[calc(100vh-5rem)] lg:flex lg:flex-col lg:justify-center scroll-mt-20"
    >
      <div className="w-full px-5 sm:px-8 lg:px-12 space-y-6">
        <div className="max-w-2xl space-y-3">
          <span className="font-mono text-xs uppercase tracking-widest text-indigo-500 dark:text-indigo-400 font-semibold">
            02 / Skills &amp; Stack
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
            Tools &amp; technologies I{' '}
            <span className="gradient-text">build with</span>
          </h2>
          <p className="text-slate-600 dark:text-slate-400">
            A balanced toolkit spanning interactive frontends, scalable backends, and modern developer workflows.
          </p>
        </div>

        {/* Category Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {skills.map((group) => (
            <div
              key={group.category}
              className="glass glass-hover rounded-2xl p-6 space-y-5"
            >
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-lg">{group.category}</h3>
                <span
                  className={`h-2 w-10 rounded-full bg-gradient-to-r ${group.accent}`}
                />
              </div>

              <div className="space-y-4">
                {group.items.map((skill) => (
                  <div key={skill.name} className="space-y-1.5">
                    <div className="flex justify-between text-sm">
                      <span className="font-medium text-slate-700 dark:text-slate-200">
                        {skill.name}
                      </span>
                      <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                        {skill.level}%
                      </span>
                    </div>
                    <div className="h-2 rounded-full bg-slate-200/80 dark:bg-white/[0.06] overflow-hidden">
                      <div
                        className={`h-full rounded-full bg-gradient-to-r ${group.accent}`}
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Quick Tech Pills */}
        <div className="flex flex-wrap gap-2.5 pt-2">
          {techPills.map((tech) => (
            <span
              key={tech}
              className="px-3.5 py-1.5 rounded-xl glass text-xs sm:text-sm font-mono text-slate-700 dark:text-slate-300 hover:border-indigo-400/50 transition-colors"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
