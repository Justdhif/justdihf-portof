import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowUpRight, CheckCircle2, Layers, Terminal, Sparkles, Database, Bot, ShieldCheck, Gamepad2, Wrench, Wallet, Library } from 'lucide-react'

function GithubIcon({ className = 'h-3.5 w-3.5' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
    </svg>
  )
}

interface Project {
  number: string
  title: string
  category: string
  tagline: string
  description: string
  features: string[]
  stack: string[]
  accentColor: string
  previewType: 'groq' | 'devkit' | 'cuan' | 'cmd' | 'bookera' | 'sarpras' | 'ayaa' | 'amprem' | 'crossword'
  liveUrl?: string
  githubUrl: string
  icon: typeof Sparkles
}

const projects: Project[] = [
  {
    number: '01',
    title: 'Groq AI Assistant',
    category: 'AI Chat & Intelligence',
    tagline: 'High-performance conversational AI assistant powered by Groq LPU.',
    description:
      'A blazing-fast conversational web application leveraging Groq hardware acceleration. Delivers ultra-low latency token streaming, custom system prompts, and privacy-first local chat persistence.',
    features: [
      'Sub-second token streaming via Groq LPU acceleration',
      'Privacy-first architecture with encrypted local storage',
      'Multi-model switching with live inference metrics',
    ],
    stack: ['React 19', 'Vite 7', 'Tailwind CSS 4', 'Groq SDK', 'Vitest'],
    accentColor: 'text-orange-600 dark:text-orange-400',
    previewType: 'groq',
    liveUrl: 'https://groq-react.vercel.app/',
    githubUrl: 'https://github.com/Justdhif/groq-react',
    icon: Sparkles,
  },
  {
    number: '02',
    title: 'DevKit Platform',
    category: 'Developer Utilities & Tooling',
    tagline: 'All-in-one developer productivity platform and privacy-first utility hub.',
    description:
      'A modular offline-capable toolkit for software engineers. Consolidates code formatters, JWT decoders, regex testers, hash generators, and database query utilities into a streamlined workspace.',
    features: [
      'Zero-latency offline client-side utility engines',
      'Integrated Neon PostgreSQL and Groq AI helpers',
      'Extensible monorepo architecture with typed contracts',
    ],
    stack: ['TypeScript', 'Next.js', 'Neon Postgres', 'Tailwind CSS', 'Groq AI'],
    accentColor: 'text-cyan-600 dark:text-cyan-400',
    previewType: 'devkit',
    liveUrl: 'https://devkit-tools-api-delta.vercel.app',
    githubUrl: 'https://github.com/Justdhif/devkit-tools',
    icon: Wrench,
  },
  {
    number: '03',
    title: 'CuanBuddy',
    category: 'Fintech & AI Budgeting',
    tagline: 'AI-powered personal finance companion with Whisper audio & vision analysis.',
    description:
      'An intelligent financial tracker that parses receipts via computer vision and transcribes voice notes with Whisper. Automatically categorizes transactions and projects monthly runway.',
    features: [
      'Automated receipt OCR and transaction extraction via Vision AI',
      'Hands-free voice expense logging powered by Groq Whisper',
      'Interactive cashflow charts and intelligent budget alerts',
    ],
    stack: ['Dart', 'Flutter', 'Next.js API', 'Tailwind CSS', 'Groq AI'],
    accentColor: 'text-emerald-600 dark:text-emerald-400',
    previewType: 'cuan',
    liveUrl: 'https://cuan-buddy-api.vercel.app',
    githubUrl: 'https://github.com/Justdhif/cuan_buddy',
    icon: Wallet,
  },
  {
    number: '04',
    title: 'CMD Todo List',
    category: 'CLI & Keyboard Productivity',
    tagline: 'Sleek, minimalist terminal-style task manager with keyboard navigation.',
    description:
      'A developer-focused task manager modeled after UNIX shells. Manage tasks, prioritize sprints, and execute bulk operations entirely through terminal commands and vim-style hotkeys.',
    features: [
      'Full command-line syntax parser with interactive autocompletion',
      'Multi-language localization support via i18next',
      'Persistent client-side storage with zero telemetry',
    ],
    stack: ['React 19', 'TypeScript', 'Tailwind CSS 4', 'Vite 7', 'i18next'],
    accentColor: 'text-violet-600 dark:text-violet-400',
    previewType: 'cmd',
    liveUrl: 'https://cmd-todo-list.vercel.app/',
    githubUrl: 'https://github.com/Justdhif/cmd-todo-list',
    icon: Terminal,
  },
  {
    number: '05',
    title: 'Bookera UKK',
    category: 'Enterprise Library Platform',
    tagline: 'Modern enterprise library management solution with dual Next.js portals.',
    description:
      'An enterprise library ecosystem built with Laravel 12 API and dual Next.js 16 portals for students and administrators. Features automated loan lifecycles, book catalogs, and penalty audits.',
    features: [
      'Dual client portals (Admin Management & Student Catalog)',
      'High-throughput Laravel 12 backend with AI recommendation',
      'Automated fine calculation and loan expiration alerts',
    ],
    stack: ['Laravel 12', 'Next.js 16', 'TypeScript', 'Tailwind CSS', 'MySQL'],
    accentColor: 'text-blue-600 dark:text-blue-400',
    previewType: 'bookera',
    githubUrl: 'https://github.com/Justdhif/bookera-ukk',
    icon: Library,
  },
  {
    number: '06',
    title: 'Sisfo Sarpras',
    category: 'Institutional Asset System',
    tagline: 'Role-driven inventory and school infrastructure management platform.',
    description:
      'A comprehensive asset and facilities tracking platform built for educational institutions. Manages item lifecycles, maintenance schedules, condition audits, and role-based damage reporting.',
    features: [
      'Granular role-based access control for staff, teachers, and admins',
      'Live reactive inventory updates with Laravel Livewire 3',
      'Maintenance procurement workflows and condition audit logs',
    ],
    stack: ['Laravel 10', 'PHP 8.2', 'Livewire 3', 'Tailwind CSS 4', 'MySQL'],
    accentColor: 'text-amber-600 dark:text-amber-400',
    previewType: 'sarpras',
    githubUrl: 'https://github.com/Justdhif/revisi-sarpras',
    icon: Database,
  },
  {
    number: '07',
    title: 'AyaaBot (CuanHD)',
    category: 'Discord Bot & Image AI',
    tagline: 'Private Discord bot for AI image upscaling and HD enhancement with virtual economy.',
    description:
      'An autonomous Discord bot infrastructure built for creative communities. Features serverless HTTP interactions, Sharp-powered image processing pipelines, and a gamified virtual economy system.',
    features: [
      'Serverless Discord HTTP interaction handler on Next.js 15',
      'High-resolution image processing and upscaling pipelines via Sharp',
      'Database persistence with Neon PostgreSQL and Drizzle ORM',
    ],
    stack: ['Next.js 15', 'TypeScript', 'Sharp', 'Neon Postgres', 'Drizzle ORM'],
    accentColor: 'text-purple-600 dark:text-purple-400',
    previewType: 'ayaa',
    liveUrl: 'https://ayaabot.vercel.app',
    githubUrl: 'https://github.com/Justdhif/ayaabot',
    icon: Bot,
  },
  {
    number: '08',
    title: 'AM Prem VIP Platform',
    category: 'Subscription & Automation',
    tagline: 'VIP automation service, REST API, and member portal monorepo.',
    description:
      'An end-to-end membership and VIP licensing automation system. Integrates Express.js microservices with a Next.js dashboard, automated transactional webhooks, and secure license issuance.',
    features: [
      'Clean Architecture REST API microservices with Express.js',
      'Automated member validation and license key provisioning',
      'Real-time transaction logging with Firebase & PostgreSQL',
    ],
    stack: ['Express.js', 'Next.js', 'TypeScript', 'shadcn/ui', 'PostgreSQL'],
    accentColor: 'text-rose-600 dark:text-rose-400',
    previewType: 'amprem',
    liveUrl: 'https://amprem-api.vercel.app',
    githubUrl: 'https://github.com/Justdhif/am_prem-api',
    icon: ShieldCheck,
  },
  {
    number: '09',
    title: 'Crossword Game',
    category: 'Interactive Web Game',
    tagline: 'Interactive web-based crossword puzzle game with dynamic clue validation.',
    description:
      'A lightweight and addictive browser crossword puzzle engine. Features responsive grid navigation, dynamic letter collision checking, instant word validation, and timer challenge modes.',
    features: [
      'Dynamic interactive crossword grid with arrow-key navigation',
      'Real-time anagram and clue answer verification engine',
      'Lightweight zero-dependency client architecture',
    ],
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Vite', 'Lucide React'],
    accentColor: 'text-teal-600 dark:text-teal-400',
    previewType: 'crossword',
    liveUrl: 'https://crossword-dusky.vercel.app/',
    githubUrl: 'https://github.com/Justdhif/crossword',
    icon: Gamepad2,
  },
]

function ProjectCard({
  project,
  index,
  total,
  containerRef,
}: {
  project: Project
  index: number
  total: number
  containerRef: React.RefObject<HTMLDivElement | null>
}) {
  const cardRef = useRef<HTMLDivElement>(null)
  const isLast = index === total - 1

  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ['start start', 'end start'],
  })

  const scale = useTransform(scrollYProgress, [0, 1], [1, isLast ? 1 : 0.96])
  const filter = useTransform(
    scrollYProgress,
    [0, 1],
    ['brightness(1)', isLast ? 'brightness(1)' : 'brightness(0.92)']
  )

  const scrollToCard = () => {
    if (!containerRef.current || !cardRef.current) return
    const containerRect = containerRef.current.getBoundingClientRect()
    const containerTop = window.scrollY + containerRect.top
    const cardHeight = cardRef.current.offsetHeight
    const targetScrollY = containerTop + index * cardHeight
    window.scrollTo({
      top: targetScrollY,
      behavior: 'smooth',
    })
  }

  const ProjectIcon = project.icon

  return (
    <div
      ref={cardRef}
      className="sticky top-0 h-[88vh] sm:h-[90vh] flex flex-col justify-start px-1 sm:px-0 pointer-events-none"
      style={{
        zIndex: index + 10,
      }}
    >
      <motion.div
        style={{
          marginTop: `calc(4.25rem + ${index * 26}px)`,
          scale,
          filter,
          transformOrigin: 'top center',
        }}
        className="pointer-events-auto w-full h-[470px] sm:h-[480px] lg:h-[495px] rounded-3xl border border-slate-200/90 dark:border-white/10 bg-[#f9fafb] dark:bg-[#0e1118] shadow-2xl shadow-slate-900/10 dark:shadow-black/80 overflow-hidden flex flex-col justify-between"
      >
        <button
          type="button"
          onClick={scrollToCard}
          aria-label={`Scroll to project ${project.number}: ${project.title}`}
          className="w-full cursor-pointer group/header select-none flex items-center justify-between border-b border-slate-200/80 dark:border-white/10 px-4 sm:px-8 py-2 sm:py-2.5 bg-slate-100/90 dark:bg-[#131620] hover:bg-slate-200/90 dark:hover:bg-[#181d2a] active:scale-[0.995] transition-all text-left shrink-0"
        >
          <div className="flex items-center gap-2 sm:gap-3 truncate pr-2">
            <span className="font-syne tabular-nums text-xs sm:text-sm font-black text-slate-950 dark:text-white group-hover/header:text-violet-600 dark:group-hover/header:text-violet-400 transition-colors shrink-0">
              {project.number}
            </span>
            <span className="h-1 w-1 rounded-full bg-slate-400 dark:bg-slate-600 shrink-0" />
            <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400 group-hover/header:text-slate-900 dark:group-hover/header:text-white transition-colors truncate">
              {project.category}
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <span className="inline-flex items-center gap-1 rounded-full border border-slate-200 dark:border-white/10 bg-white/80 dark:bg-white/5 px-2 sm:px-2.5 py-0.5 text-[9px] sm:text-[10px] font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 group-hover/header:border-violet-300 dark:group-hover/header:border-violet-500/40 transition-colors">
              <Layers className="h-3 w-3 text-violet-600 dark:text-violet-400 hidden sm:inline" />
              <span className="hidden sm:inline">Project </span>
              {index + 1} of {total}
            </span>
          </div>
        </button>

        <div className="p-4 sm:p-6 lg:p-7 flex-1 flex flex-col justify-between overflow-hidden">
          <div className="grid gap-6 lg:grid-cols-12 lg:gap-8 items-center h-full">
            <div className="w-full lg:col-span-6 flex flex-col justify-between h-full space-y-2.5 sm:space-y-3">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <div className="p-1 rounded-md bg-slate-200/60 dark:bg-white/10">
                    <ProjectIcon className={`h-3.5 w-3.5 ${project.accentColor}`} />
                  </div>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-slate-400">
                    JUSTDHIF / {project.githubUrl.split('/').pop()}
                  </span>
                </div>
                <h3 className="font-syne text-xl sm:text-2xl lg:text-[28px] font-black tracking-tight text-slate-950 dark:text-white transition-colors">
                  {project.title}
                </h3>
                <p className="mt-1 text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-300">
                  {project.tagline}
                </p>
              </div>

              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed line-clamp-2 sm:line-clamp-3">
                {project.description}
              </p>

              <ul className="space-y-1.5 text-xs text-slate-600 dark:text-slate-400">
                {project.features.slice(0, 2).map((feature) => (
                  <li key={feature} className="flex items-start gap-2 leading-relaxed">
                    <CheckCircle2 className={`h-3.5 w-3.5 shrink-0 mt-0.5 ${project.accentColor}`} />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-1 flex flex-wrap gap-1 sm:gap-1.5 border-t border-slate-200/60 dark:border-white/5">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-slate-200 dark:border-white/10 bg-white dark:bg-white/5 px-2 sm:px-2.5 py-0.5 text-[10px] sm:text-[11px] font-semibold text-slate-700 dark:text-slate-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="pt-1 flex items-center gap-2.5 sm:gap-3">
                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="group inline-flex items-center gap-1.5 sm:gap-2 rounded-full bg-slate-950 dark:bg-white text-white dark:text-slate-950 px-4 sm:px-5 py-2 text-[11px] sm:text-xs font-bold uppercase tracking-wider transition hover:bg-slate-800 dark:hover:bg-slate-200 shadow-sm"
                  >
                    <span>Live Preview</span>
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 dark:border-white/10 bg-slate-100 dark:bg-white/5 px-3.5 py-2 text-[10px] font-bold uppercase tracking-wider text-slate-500">
                    Internal System
                  </span>
                )}
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 sm:gap-2 rounded-full border border-slate-300 dark:border-white/20 bg-white dark:bg-white/5 px-3.5 sm:px-4 py-2 text-[11px] sm:text-xs font-bold text-slate-800 dark:text-white transition hover:border-slate-400 dark:hover:border-white/40 hover:bg-black/5 dark:hover:bg-white/10"
                >
                  <GithubIcon className="h-3.5 w-3.5" />
                  <span>Code</span>
                </a>
              </div>
            </div>

            <div className="hidden lg:flex lg:col-span-6 h-full flex-col justify-center">
              <div className="relative rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#151823] p-3 sm:p-4 shadow-lg overflow-hidden group">
                <div className="flex items-center justify-between pb-2 mb-2.5 border-b border-slate-100 dark:border-white/5">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2 w-2 sm:h-2.5 sm:w-2.5 rounded-full bg-rose-400" />
                    <span className="h-2 w-2 sm:h-2.5 sm:w-2.5 rounded-full bg-amber-400" />
                    <span className="h-2 w-2 sm:h-2.5 sm:w-2.5 rounded-full bg-emerald-400" />
                  </div>
                  <span className="text-[9px] sm:text-[10px] font-mono text-slate-400 dark:text-slate-500">
                    github.com/Justdhif/{project.githubUrl.split('/').pop()}
                  </span>
                </div>

                {project.previewType === 'groq' && (
                  <div className="space-y-2 font-mono text-xs">
                    <div className="flex items-center justify-between bg-orange-50 dark:bg-orange-950/30 rounded-lg px-2.5 py-1.5">
                      <span className="text-[11px] font-bold text-orange-800 dark:text-orange-200">
                        llama-3.3-70b-versatile
                      </span>
                      <span className="text-[9px] font-bold text-orange-600 dark:text-orange-400 bg-orange-100 dark:bg-orange-900/60 px-2 py-0.5 rounded">
                        840 tok/s LPU
                      </span>
                    </div>
                    <div className="rounded-xl border border-slate-100 dark:border-white/5 bg-slate-50/70 dark:bg-[#181b24] p-2.5 space-y-1.5">
                      <div className="flex items-center justify-between text-[10px] text-slate-500">
                        <span>Streaming Response:</span>
                        <span className="text-emerald-600 dark:text-emerald-400 font-bold">200 OK (110ms)</span>
                      </div>
                      <p className="font-mono text-slate-800 dark:text-slate-200 text-[10px] bg-white dark:bg-white/5 p-2 rounded border border-slate-100 dark:border-white/5">
                        &quot;Privacy-first AI chat with token caching enabled.&quot;
                      </p>
                    </div>
                  </div>
                )}

                {project.previewType === 'devkit' && (
                  <div className="space-y-2 font-sans text-xs">
                    <div className="flex items-center justify-between bg-cyan-50 dark:bg-cyan-950/30 rounded-lg px-2.5 py-1.5">
                      <span className="text-[11px] font-bold text-cyan-800 dark:text-cyan-200">
                        Utility Hub Active
                      </span>
                      <span className="text-[9px] font-bold text-cyan-600 dark:text-cyan-400 bg-cyan-100 dark:bg-cyan-900/60 px-2 py-0.5 rounded">
                        12+ Offline Tools
                      </span>
                    </div>
                    <div className="grid grid-cols-2 gap-2 text-[10px]">
                      <div className="rounded-lg bg-slate-50/70 dark:bg-[#181b24] p-2 border border-slate-100 dark:border-white/5">
                        <span className="text-slate-400 block mb-0.5 font-bold">JWT Inspector</span>
                        <span className="text-cyan-600 dark:text-cyan-400 font-mono">RS256 Verified</span>
                      </div>
                      <div className="rounded-lg bg-slate-50/70 dark:bg-[#181b24] p-2 border border-slate-100 dark:border-white/5">
                        <span className="text-slate-400 block mb-0.5 font-bold">Neon SQL Query</span>
                        <span className="text-emerald-600 dark:text-emerald-400 font-mono">1.2ms Exec</span>
                      </div>
                    </div>
                  </div>
                )}

                {project.previewType === 'cuan' && (
                  <div className="space-y-2 font-sans text-xs">
                    <div className="flex items-center justify-between bg-emerald-50 dark:bg-emerald-950/30 rounded-lg px-2.5 py-1.5">
                      <span className="text-[11px] font-bold text-emerald-800 dark:text-emerald-200">
                        CuanBuddy AI Sync
                      </span>
                      <span className="text-[9px] font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-100 dark:bg-emerald-900/60 px-2 py-0.5 rounded">
                        Vision OCR Active
                      </span>
                    </div>
                    <div className="rounded-xl border border-slate-100 dark:border-white/5 bg-slate-50/70 dark:bg-[#181b24] p-2.5 space-y-1.5">
                      <div className="flex items-center justify-between text-[10px]">
                        <span className="text-slate-600 dark:text-slate-300">Coffee &amp; Work Space</span>
                        <span className="font-bold text-slate-900 dark:text-white">-Rp 45.000</span>
                      </div>
                      <div className="h-1.5 w-full rounded-full bg-slate-100 dark:bg-white/10 overflow-hidden">
                        <div className="h-full bg-emerald-500 w-3/4 rounded-full" />
                      </div>
                      <div className="flex justify-between text-[8px] text-slate-400 font-mono">
                        <span>Whisper Audio Parsed</span>
                        <span>Budget Safe (75%)</span>
                      </div>
                    </div>
                  </div>
                )}

                {project.previewType === 'cmd' && (
                  <div className="space-y-2 font-mono text-xs">
                    <div className="flex items-center justify-between bg-violet-50 dark:bg-violet-950/30 rounded-lg px-2.5 py-1.5">
                      <span className="text-[11px] font-bold text-violet-800 dark:text-violet-200">
                        justdhif@terminal: ~/todo
                      </span>
                      <span className="text-[9px] font-bold text-violet-600 dark:text-violet-400 bg-violet-100 dark:bg-violet-900/60 px-2 py-0.5 rounded">
                        VIM Mode
                      </span>
                    </div>
                    <div className="rounded-xl border border-slate-100 dark:border-white/5 bg-slate-950 p-2.5 text-slate-200 text-[10px] space-y-1">
                      <p className="text-emerald-400">$ todo add --priority high &quot;Ship v2.0&quot;</p>
                      <p className="text-slate-400">[OK] Task #42 created with tag #launch</p>
                      <p className="text-slate-500 animate-pulse">&gt; _</p>
                    </div>
                  </div>
                )}

                {project.previewType === 'bookera' && (
                  <div className="space-y-2 font-sans text-xs">
                    <div className="flex items-center justify-between bg-blue-50 dark:bg-blue-950/30 rounded-lg px-2.5 py-1.5">
                      <span className="text-[11px] font-bold text-blue-800 dark:text-blue-200">
                        Bookera Dual Portal
                      </span>
                      <span className="text-[9px] font-bold text-blue-600 dark:text-blue-400 bg-blue-100 dark:bg-blue-900/60 px-2 py-0.5 rounded">
                        Laravel 12 API
                      </span>
                    </div>
                    <div className="grid grid-cols-2 gap-2 text-[10px]">
                      <div className="rounded-lg bg-slate-50/70 dark:bg-[#181b24] p-2 border border-slate-100 dark:border-white/5">
                        <span className="text-slate-400 block mb-0.5">Admin Management</span>
                        <span className="text-blue-600 dark:text-blue-400 font-bold">1,420 Volumes</span>
                      </div>
                      <div className="rounded-lg bg-slate-50/70 dark:bg-[#181b24] p-2 border border-slate-100 dark:border-white/5">
                        <span className="text-slate-400 block mb-0.5">Student Borrowings</span>
                        <span className="text-emerald-600 dark:text-emerald-400 font-bold">Zero Overdue</span>
                      </div>
                    </div>
                  </div>
                )}

                {project.previewType === 'sarpras' && (
                  <div className="space-y-2 font-sans text-xs">
                    <div className="flex items-center justify-between bg-amber-50 dark:bg-amber-950/30 rounded-lg px-2.5 py-1.5">
                      <span className="text-[11px] font-bold text-amber-800 dark:text-amber-200">
                        Sisfo Sarpras System
                      </span>
                      <span className="text-[9px] font-bold text-amber-600 dark:text-amber-400 bg-amber-100 dark:bg-amber-900/60 px-2 py-0.5 rounded">
                        Livewire 3
                      </span>
                    </div>
                    <div className="rounded-xl border border-slate-100 dark:border-white/5 bg-slate-50/70 dark:bg-[#181b24] p-2.5 space-y-1.5">
                      <div className="flex items-center justify-between text-[10px]">
                        <span className="text-slate-600 dark:text-slate-300">Lab Komputer RPL 1</span>
                        <span className="text-emerald-600 dark:text-emerald-400 font-bold">Kondisi Baik (36 PC)</span>
                      </div>
                      <div className="flex items-center justify-between text-[10px]">
                        <span className="text-slate-600 dark:text-slate-300">Proyektor Gedung B</span>
                        <span className="text-amber-600 dark:text-amber-400 font-bold">Dalam Perawatan</span>
                      </div>
                    </div>
                  </div>
                )}

                {project.previewType === 'ayaa' && (
                  <div className="space-y-2 font-sans text-xs">
                    <div className="flex items-center justify-between bg-purple-50 dark:bg-purple-950/30 rounded-lg px-2.5 py-1.5">
                      <span className="text-[11px] font-bold text-purple-800 dark:text-purple-200">
                        Discord Bot (CuanHD)
                      </span>
                      <span className="text-[9px] font-bold text-purple-600 dark:text-purple-400 bg-purple-100 dark:bg-purple-900/60 px-2 py-0.5 rounded">
                        Sharp 4K Upscale
                      </span>
                    </div>
                    <div className="rounded-xl border border-slate-100 dark:border-white/5 bg-[#2b2d31] p-2.5 text-slate-100 text-[10px] space-y-1 font-mono">
                      <p className="text-purple-300">/upscale scale:4x format:png</p>
                      <p className="text-emerald-400">Rendered in 420ms | 3840x2160</p>
                    </div>
                  </div>
                )}

                {project.previewType === 'amprem' && (
                  <div className="space-y-2 font-sans text-xs">
                    <div className="flex items-center justify-between bg-rose-50 dark:bg-rose-950/30 rounded-lg px-2.5 py-1.5">
                      <span className="text-[11px] font-bold text-rose-800 dark:text-rose-200">
                        AM Prem API Monorepo
                      </span>
                      <span className="text-[9px] font-bold text-rose-600 dark:text-rose-400 bg-rose-100 dark:bg-rose-900/60 px-2 py-0.5 rounded">
                        Express + Next.js
                      </span>
                    </div>
                    <div className="grid grid-cols-2 gap-2 text-[10px]">
                      <div className="rounded-lg bg-slate-50/70 dark:bg-[#181b24] p-2 border border-slate-100 dark:border-white/5">
                        <span className="text-slate-400 block mb-0.5">License Gate</span>
                        <span className="text-rose-600 dark:text-rose-400 font-bold">Auto-Provision</span>
                      </div>
                      <div className="rounded-lg bg-slate-50/70 dark:bg-[#181b24] p-2 border border-slate-100 dark:border-white/5">
                        <span className="text-slate-400 block mb-0.5">API Latency</span>
                        <span className="text-emerald-600 dark:text-emerald-400 font-bold">&lt; 25ms Global</span>
                      </div>
                    </div>
                  </div>
                )}

                {project.previewType === 'crossword' && (
                  <div className="space-y-2 font-mono text-xs">
                    <div className="flex items-center justify-between bg-teal-50 dark:bg-teal-950/30 rounded-lg px-2.5 py-1.5">
                      <span className="text-[11px] font-bold text-teal-800 dark:text-teal-200">
                        Crossword Game Engine
                      </span>
                      <span className="text-[9px] font-bold text-teal-600 dark:text-teal-400 bg-teal-100 dark:bg-teal-900/60 px-2 py-0.5 rounded">
                        Interactive Matrix
                      </span>
                    </div>
                    <div className="rounded-xl border border-slate-100 dark:border-white/5 bg-slate-50/70 dark:bg-[#181b24] p-2.5 space-y-1.5">
                      <div className="flex items-center justify-between text-[10px] text-slate-500">
                        <span>Active Clue 04 Across:</span>
                        <span className="text-teal-600 dark:text-teal-400 font-bold">MATCH (5/5)</span>
                      </div>
                      <div className="grid grid-cols-5 gap-1 text-center font-bold text-slate-800 dark:text-white text-[11px]">
                        <div className="p-1 rounded bg-white dark:bg-white/10 border border-slate-200 dark:border-white/10">R</div>
                        <div className="p-1 rounded bg-white dark:bg-white/10 border border-slate-200 dark:border-white/10">E</div>
                        <div className="p-1 rounded bg-white dark:bg-white/10 border border-slate-200 dark:border-white/10">A</div>
                        <div className="p-1 rounded bg-white dark:bg-white/10 border border-slate-200 dark:border-white/10">C</div>
                        <div className="p-1 rounded bg-white dark:bg-white/10 border border-slate-200 dark:border-white/10">T</div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

export function ProjectsSection() {
  const containerRef = useRef<HTMLDivElement>(null)

  return (
    <section
      id="projects"
      className="relative border-t border-slate-200/60 dark:border-white/5 bg-white dark:bg-[#050508] px-6 pt-20 pb-16 lg:pl-24 xl:pl-28 2xl:pl-36 lg:pr-16 xl:pr-20 2xl:pr-28 transition-colors duration-300"
    >
      <div className="w-full">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mb-10 sm:mb-14 flex flex-col sm:flex-row sm:items-end justify-between gap-6"
        >
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-slate-400 dark:text-slate-500">
              // SELECTED WORK
            </span>
            <h2 className="mt-3 font-syne text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-slate-950 dark:text-white transition-colors">
              Featured projects<span className="text-violet-600 dark:text-violet-400">.</span>
            </h2>
          </div>
          <p className="max-w-md text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
            A curated showcase of real-world applications, developer utilities, and AI-powered systems engineered by Justdhif.
          </p>
        </motion.div>

        <div ref={containerRef} className="relative">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.number}
              project={project}
              index={index}
              total={projects.length}
              containerRef={containerRef}
            />
          ))}
          <div className="h-[50vh] sm:h-[60vh] pointer-events-none" />
        </div>
      </div>
    </section>
  )
}
