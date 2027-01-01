export const PROFILE = {
  name: 'Vanaja',
  handle: '@vanaja.dev',
  role: 'Full-Stack Developer & UI Engineer',
  tagline: 'Crafting fast, accessible, and visually refined web applications.',
  bio: `I'm a passionate software developer focused on building modern web experiences that balance clean architecture with thoughtful design. I love turning complex problems into intuitive, high-performance interfaces using React, TypeScript, Node.js, and modern cloud tooling.`,
  location: 'Available Worldwide · Remote',
  availability: 'Available',
  website: 'vanaja.dev',
  phone: '+91 98765 43210',
  degree: 'B.S. Computer Science',
  city: 'Remote · India',
  aboutImage: './hero-illustration.jpg',
  aboutSummary:
    'Dedicated to writing clean, maintainable code and crafting intuitive, high-performance web interfaces. Always eager to collaborate on modern full-stack products, design systems, and impactful developer tools.',
  heroImage: './hero-illustration.jpg',
  email: 'hello@vanaja.dev',
  github: 'https://github.com',
  linkedin: 'https://linkedin.com',
  twitter: 'https://x.com',
  stats: [
    {
      label: 'Years Coding',
      value: '3+',
      subtext: 'Building scalable web apps & clean user interfaces',
    },
    {
      label: 'Projects Shipped',
      value: '20+',
      subtext: 'Full-stack & frontend products delivered end-to-end',
    },
    {
      label: 'Tech Stack',
      value: '15+',
      subtext: 'Modern frameworks, APIs, databases & cloud tools',
    },
  ],
};

export const SKILLS = [
  {
    category: 'Frontend',
    accent: 'from-indigo-500 to-cyan-500',
    items: [
      { name: 'React / Next.js', level: 92 },
      { name: 'TypeScript / JavaScript', level: 90 },
      { name: 'Tailwind CSS', level: 95 },
      { name: 'HTML5 & Modern CSS', level: 96 },
    ],
  },
  {
    category: 'Backend & Data',
    accent: 'from-purple-500 to-pink-500',
    items: [
      { name: 'Node.js & Express', level: 85 },
      { name: 'REST & GraphQL APIs', level: 86 },
      { name: 'PostgreSQL / MongoDB', level: 80 },
      { name: 'PHP & MySQL', level: 82 },
    ],
  },
  {
    category: 'Tools & Cloud',
    accent: 'from-cyan-500 to-emerald-500',
    items: [
      { name: 'Git & GitHub Actions', level: 90 },
      { name: 'Vite & Webpack', level: 88 },
      { name: 'Docker & Linux', level: 76 },
      { name: 'Figma & UI Prototyping', level: 84 },
    ],
  },
];

export const TECH_PILLS = [
  'React',
  'TypeScript',
  'Tailwind CSS',
  'Vite',
  'Node.js',
  'Next.js',
  'PostgreSQL',
  'MongoDB',
  'GraphQL',
  'Docker',
  'Git',
  'Figma',
];

export const PROJECT_CATEGORIES = ['All', 'Full-Stack', 'Frontend', 'AI & Tools'];

export const PROJECTS = [
  {
    id: 'pulseboard',
    title: 'PulseBoard Analytics',
    category: 'Full-Stack',
    shortDesc: 'Real-time SaaS telemetry dashboard with customizable widgets and team workspaces.',
    fullDesc:
      'A full-stack analytics platform built for engineering teams to monitor API latency, error budgets, and deployment velocity in real time. Features role-based access control, WebSocket live streams, and exportable reports.',
    tech: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Tailwind CSS'],
    gradient: 'from-indigo-500/20 via-purple-500/20 to-cyan-500/20',
    highlights: [
      'Sub-100ms live metric updates via WebSockets',
      'Drag-and-drop customizable widget grid',
      'Dark & light theme with keyboard-first navigation',
    ],
    liveUrl: 'https://example.com',
    repoUrl: 'https://github.com',
    year: '2026',
  },
  {
    id: 'syntaxcraft',
    title: 'SyntaxCraft Studio',
    category: 'AI & Tools',
    shortDesc: 'Browser-based code snippet & API playground with instant live preview.',
    fullDesc:
      'An interactive developer sandbox for testing REST endpoints, formatting JSON/TypeScript payloads, and sharing runnable UI snippets with zero setup.',
    tech: ['React', 'Vite', 'Monaco Editor', 'Tailwind CSS'],
    gradient: 'from-cyan-500/20 via-teal-500/20 to-emerald-500/20',
    highlights: [
      'Zero-latency client-side bundling and preview',
      'Built-in request history and cURL export',
      'Shareable URL state compression',
    ],
    liveUrl: 'https://example.com',
    repoUrl: 'https://github.com',
    year: '2026',
  },
  {
    id: 'auraui',
    title: 'AuraUI Design System',
    category: 'Frontend',
    shortDesc: 'Accessible, glassmorphic React component library with 40+ primitives.',
    fullDesc:
      'A lightweight, WAI-ARIA compliant component kit designed for modern web apps. Built with composable primitives, CSS variables, and zero runtime style overhead.',
    tech: ['React', 'Tailwind CSS', 'Radix Primitives', 'Storybook'],
    gradient: 'from-purple-500/20 via-pink-500/20 to-rose-500/20',
    highlights: [
      'Full keyboard navigation & screen reader support',
      'Tree-shakeable bundle under 14KB gzipped',
      'Interactive documentation & theme customizer',
    ],
    liveUrl: 'https://example.com',
    repoUrl: 'https://github.com',
    year: '2025',
  },
  {
    id: 'taskflow',
    title: 'TaskFlow Kanban',
    category: 'Full-Stack',
    shortDesc: 'Collaborative sprint planner with optimistic UI updates and markdown notes.',
    fullDesc:
      'A linear-inspired project management tool supporting multi-board workflows, keyboard shortcuts, and instant optimistic mutations backed by a REST API.',
    tech: ['Next.js', 'TypeScript', 'Prisma', 'PostgreSQL'],
    gradient: 'from-amber-500/20 via-orange-500/20 to-pink-500/20',
    highlights: [
      'Command palette (Cmd+K) for rapid actions',
      'Optimistic drag-and-drop card reordering',
      'Rich markdown descriptions with code blocks',
    ],
    liveUrl: 'https://example.com',
    repoUrl: 'https://github.com',
    year: '2025',
  },
  {
    id: 'documind',
    title: 'DocuMind Search',
    category: 'AI & Tools',
    shortDesc: 'Semantic documentation search assistant with instant citation previews.',
    fullDesc:
      'A smart knowledge-base explorer that indexes markdown docs and lets developers ask natural-language questions with direct section citations.',
    tech: ['React', 'Node.js', 'Vector Search', 'Tailwind CSS'],
    gradient: 'from-blue-500/20 via-indigo-500/20 to-violet-500/20',
    highlights: [
      'Instant fuzzy + semantic hybrid search',
      'Inline code snippet copy and syntax highlighting',
      'Clean split-pane reading experience',
    ],
    liveUrl: 'https://example.com',
    repoUrl: 'https://github.com',
    year: '2025',
  },
  {
    id: 'folio-engine',
    title: 'Minimalist Weather & Focus',
    category: 'Frontend',
    shortDesc: 'Ambient Pomodoro & weather companion with dynamic glassmorphic themes.',
    fullDesc:
      'A calm productivity web app combining ambient focus timers, task checklists, and live weather-reactive gradients.',
    tech: ['React', 'Vite', 'OpenWeather API', 'CSS'],
    gradient: 'from-emerald-500/20 via-cyan-500/20 to-sky-500/20',
    highlights: [
      'Dynamic gradients synced to local time & weather',
      'Persistent local storage for tasks and streaks',
      'Responsive mobile-first layout',
    ],
    liveUrl: 'https://example.com',
    repoUrl: 'https://github.com',
    year: '2024',
  },
];

export const TIMELINE = [
  {
    id: 1,
    type: 'Experience',
    role: 'Full-Stack Developer',
    org: 'Freelance & Open Source',
    period: '2025 — Present',
    description:
      'Designing and shipping custom web applications, interactive dashboards, and performant React frontends for startups and creators.',
    tags: ['React', 'TypeScript', 'Node.js', 'Tailwind CSS'],
  },
  {
    id: 2,
    type: 'Experience',
    role: 'Frontend Engineer Intern',
    org: 'Digital Product Studio',
    period: '2024 — 2025',
    description:
      'Built reusable UI components, improved Core Web Vitals by 32%, and collaborated closely with designers to ship responsive interfaces.',
    tags: ['React', 'JavaScript', 'REST APIs', 'Figma'],
  },
  {
    id: 3,
    type: 'Education',
    role: 'B.S. in Computer Science',
    org: 'University of Technology',
    period: '2021 — 2025',
    description:
      'Focused on Software Engineering, Web Systems, Data Structures, and Human-Computer Interaction. Led the campus web dev club.',
    tags: ['Algorithms', 'Databases', 'Web Architecture'],
  },
  {
    id: 4,
    type: 'Education',
    role: 'Full-Stack Web Certification',
    org: 'Online Engineering Track',
    period: '2023',
    description:
      'Completed intensive coursework in modern JavaScript, backend APIs, relational databases, and automated testing.',
    tags: ['Node.js', 'PostgreSQL', 'Testing'],
  },
];
