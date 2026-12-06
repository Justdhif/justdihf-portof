import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion'
import { Calendar, Briefcase, GraduationCap, ArrowUpRight } from 'lucide-react'
import { RoughHighlight } from './RoughHighlight'

interface ExperienceItem {
  year: string
  period: string
  role: string
  company: string
  description: string[]
  skills: string[]
  type: 'work' | 'education'
}

const experiences: ExperienceItem[] = [
  {
    year: '2026',
    period: '2026 — PRESENT',
    role: 'Undergraduate Informatics Student',
    company: 'Universitas Indraprasta PGRI',
    description: [
      'Active undergraduate student expanding computer science and software engineering capabilities.',
      'Studying backend architecture and modern service development using Python and Nest.js.',
      'Building scalable web applications and exploring modern software engineering principles.',
    ],
    skills: ['Python', 'Nest.js', 'TypeScript', 'Software Engineering', 'System Design'],
    type: 'education',
  },
  {
    year: '2025',
    period: '2025 • 5 MONTHS',
    role: 'Fullstack Developer Intern',
    company: 'PT Light Code Digital',
    description: [
      'Completed a 5-month internship developing dynamic multi-platform software projects.',
      'Engineered interactive frontend applications with Next.js and robust backend services with Laravel.',
      'Containerized development and production environments using Docker.',
    ],
    skills: ['Next.js', 'Laravel', 'Docker', 'Multi-Platform', 'REST APIs', 'TypeScript'],
    type: 'work',
  },
  {
    year: '2023',
    period: '2023 — 2025',
    role: 'Vocational High School Student (RPL)',
    company: 'SMK Taruna Bhakti',
    description: [
      'Completed vocational education in software engineering with comprehensive coding fundamentals.',
      'Learned and practiced development across Java, HTML, CSS, JavaScript, Express, PHP, Laravel, and Flutter.',
      'Engineered practical fullstack web applications and cross-platform mobile prototypes.',
    ],
    skills: ['Java', 'PHP', 'Laravel', 'JavaScript', 'Express', 'Flutter', 'HTML/CSS'],
    type: 'education',
  },
]

export function ExperienceSection() {
  const [activeYear, setActiveYear] = useState('2026')
  const mobileContainerRef = useRef<HTMLDivElement>(null)
  const [cardStep, setCardStep] = useState(336)
  const touchStartX = useRef<number | null>(null)

  const { scrollYProgress } = useScroll({
    target: mobileContainerRef,
    offset: ['start start', 'end end'],
  })

  useEffect(() => {
    const updateStep = () => {
      const cardEl = document.getElementById('exp-card-mobile-0')
      if (cardEl) {
        setCardStep(cardEl.offsetWidth + 16)
      }
    }
    updateStep()
    window.addEventListener('resize', updateStep)
    return () => window.removeEventListener('resize', updateStep)
  }, [])

  const translateX = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    [0, -cardStep, -cardStep * 2]
  )

  useEffect(() => {
    const unsubscribe = scrollYProgress.on('change', (latest) => {
      if (window.innerWidth >= 1024) return
      if (latest < 0.33) {
        setActiveYear('2026')
      } else if (latest < 0.67) {
        setActiveYear('2025')
      } else {
        setActiveYear('2023')
      }
    })
    return () => unsubscribe()
  }, [scrollYProgress])

  const scrollToMobileCard = (index: number) => {
    if (!mobileContainerRef.current) return
    const rect = mobileContainerRef.current.getBoundingClientRect()
    const scrollTop = window.scrollY + rect.top
    const totalScrollable = mobileContainerRef.current.offsetHeight - window.innerHeight
    const targetScroll = scrollTop + (index / 2) * totalScrollable
    window.scrollTo({ top: targetScroll, behavior: 'smooth' })
  }

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX
  }

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return
    const diff = touchStartX.current - e.changedTouches[0].clientX
    touchStartX.current = null
    if (Math.abs(diff) > 40) {
      const currentIndex = experiences.findIndex((e) => e.year === activeYear)
      if (diff > 0 && currentIndex < experiences.length - 1) {
        scrollToMobileCard(currentIndex + 1)
      } else if (diff < 0 && currentIndex > 0) {
        scrollToMobileCard(currentIndex - 1)
      }
    }
  }

  useEffect(() => {
    const handleScroll = () => {
      if (window.innerWidth < 1024) return
      const innerHeight = window.innerHeight

      const section = document.getElementById('experience-desktop')
      if (!section) return
      const secRect = section.getBoundingClientRect()
      if (secRect.bottom < 0 || secRect.top > innerHeight) return

      const focalY = innerHeight * 0.45
      let bestYear = '2026'
      let minDistance = Infinity

      for (const item of experiences) {
        const el = document.getElementById(`exp-desktop-${item.year}`)
        if (el) {
          const rect = el.getBoundingClientRect()
          const cardCenter = rect.top + rect.height / 2
          const dist = Math.abs(cardCenter - focalY)
          if (dist < minDistance) {
            minDistance = dist
            bestYear = item.year
          }
        }
      }

      setActiveYear(bestYear)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()

    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  return (
    <section
      id="experience"
      className="border-t border-slate-200/60 dark:border-white/5 bg-[#f4f5f7] dark:bg-[#0e1118] transition-colors duration-300"
    >
      <div
        ref={mobileContainerRef}
        className="relative h-[250vh] lg:hidden"
      >
        <div className="sticky top-0 h-screen w-full flex flex-col justify-center overflow-hidden px-5 py-6">
          <div className="w-full max-w-md mx-auto">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-slate-400 dark:text-slate-500">
                // MY STORY
              </span>
              <h2 className="font-syne text-2xl sm:text-3xl font-black tracking-tight text-slate-950 dark:text-white transition-colors">
                Let&apos;s go back in{' '}
                <span className="whitespace-nowrap">
                  <RoughHighlight type="highlight" padding={[1, 6]} delay={350}>
                    time
                  </RoughHighlight>
                  <span className="text-violet-600 dark:text-violet-400">.</span>
                </span>
              </h2>
              <div className="mt-2 h-14 sm:h-16 flex items-center">
                <AnimatePresence mode="popLayout">
                  <motion.div
                    key={activeYear}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                  >
                    <span className="font-syne tabular-nums text-5xl sm:text-6xl font-black tracking-tight text-slate-950 dark:text-white leading-none select-none inline-block">
                      {activeYear}
                    </span>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            <div className="relative mt-6 mb-5 px-3">
              <div className="relative flex items-start justify-between">
                <div className="absolute left-4 right-4 top-4 -translate-y-1/2 h-0.5 bg-slate-200 dark:bg-white/10">
                  <motion.div
                    className="h-full bg-violet-600 dark:bg-violet-400 origin-left"
                    animate={{
                      width:
                        activeYear === '2026'
                          ? '0%'
                          : activeYear === '2025'
                            ? '50%'
                            : '100%',
                    }}
                    transition={{ duration: 0.3 }}
                  />
                </div>

                {experiences.map((exp, idx) => {
                  const isActive = activeYear === exp.year
                  const Icon = exp.type === 'work' ? Briefcase : GraduationCap

                  return (
                    <button
                      key={exp.year}
                      type="button"
                      onClick={() => scrollToMobileCard(idx)}
                      className="relative z-10 flex flex-col items-center group cursor-pointer focus:outline-none"
                    >
                      <div
                        className={`flex h-8 w-8 items-center justify-center rounded-full border transition-all duration-300 ${
                          isActive
                            ? 'border-violet-600 bg-violet-600 text-white dark:border-violet-400 dark:bg-violet-400 dark:text-black shadow-md shadow-violet-500/30 scale-110 ring-4 ring-violet-500/20'
                            : 'border-slate-300 dark:border-white/20 bg-white dark:bg-[#151823] text-slate-500 dark:text-slate-400'
                        }`}
                      >
                        <Icon className="h-3.5 w-3.5" />
                      </div>
                      <span
                        className={`mt-1 text-[11px] font-bold tabular-nums transition-colors duration-300 ${
                          isActive
                            ? 'text-violet-600 dark:text-violet-400'
                            : 'text-slate-400 dark:text-slate-500'
                        }`}
                      >
                        {exp.year}
                      </span>
                    </button>
                  )
                })}
              </div>
            </div>

            <div
              className="overflow-hidden py-1"
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
            >
              <motion.div
                style={{ x: translateX }}
                className="flex gap-4 items-stretch"
              >
                {experiences.map((exp, idx) => {
                  const isActive = activeYear === exp.year

                  return (
                    <div
                      key={exp.year}
                      id={`exp-card-mobile-${idx}`}
                      onClick={() => scrollToMobileCard(idx)}
                      className={`w-[85vw] max-w-[340px] shrink-0 rounded-2xl border p-5 transition-all duration-300 cursor-pointer ${
                        isActive
                          ? 'border-slate-300 dark:border-white/25 bg-white dark:bg-[#151823] shadow-lg ring-1 ring-violet-500/20'
                          : 'border-slate-200/80 dark:border-white/10 bg-white/70 dark:bg-[#12151e]/70 opacity-60'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                          <Calendar className="h-3 w-3" />
                          {exp.period}
                        </span>
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-wider ${
                            exp.type === 'work'
                              ? 'bg-violet-100 dark:bg-violet-950/60 text-violet-700 dark:text-violet-300'
                              : 'bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300'
                          }`}
                        >
                          {exp.type === 'work' ? 'Professional' : 'Academic'}
                        </span>
                      </div>

                      <h3 className="mt-2.5 font-syne text-lg font-bold tracking-tight text-slate-950 dark:text-white transition-colors">
                        {exp.role}
                      </h3>

                      <p className="mt-0.5 text-xs font-semibold text-slate-700 dark:text-slate-300">
                        {exp.company}
                      </p>

                      <ul className="mt-3 space-y-1.5 text-xs text-slate-600 dark:text-slate-400">
                        {exp.description.map((item) => (
                          <li key={item} className="flex items-start gap-1.5 leading-relaxed">
                            <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-violet-600 dark:text-violet-400 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-4 flex flex-wrap gap-1 pt-3 border-t border-slate-100 dark:border-white/5">
                        {exp.skills.map((skill) => (
                          <span
                            key={skill}
                            className="rounded border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/5 px-2 py-0.5 text-[10px] font-semibold text-slate-700 dark:text-slate-300"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  )
                })}
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      <div
        id="experience-desktop"
        className="hidden lg:flex min-h-screen flex-col justify-center px-6 py-24 lg:pl-24 xl:pl-28 2xl:pl-36 lg:pr-16 xl:pr-20 2xl:pr-28"
      >
        <div className="w-full">
          <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.8fr)] lg:gap-20 xl:gap-24 items-start">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="lg:sticky lg:top-28 space-y-6"
            >
              <span className="text-xs font-bold uppercase tracking-[0.25em] text-slate-400 dark:text-slate-500">
                // MY STORY
              </span>

              <h2 className="font-syne text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-slate-950 dark:text-white transition-colors">
                Let&apos;s go back in{' '}
                <span className="whitespace-nowrap">
                  <RoughHighlight type="highlight" padding={[2, 6]} delay={350}>
                    time
                  </RoughHighlight>
                  <span className="text-violet-600 dark:text-violet-400">.</span>
                </span>
              </h2>

              <p className="max-w-md text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                A chronological timeline of software development craftsmanship, academic pursuits, and hands-on production engineering.
              </p>

              <div className="relative mt-6 h-20 sm:h-24 lg:h-28 flex items-center">
                <AnimatePresence mode="popLayout">
                  <motion.div
                    key={activeYear}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -14 }}
                    transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <span className="font-syne tabular-nums text-6xl sm:text-7xl lg:text-7xl xl:text-8xl font-black tracking-tight text-slate-950 dark:text-white leading-none select-none inline-block">
                      {activeYear}
                    </span>
                  </motion.div>
                </AnimatePresence>
              </div>
            </motion.div>

            <div className="relative pl-6 sm:pl-8 border-l border-slate-200 dark:border-white/10 space-y-10 lg:space-y-12">
              {experiences.map((exp) => {
                const isActive = activeYear === exp.year
                const Icon = exp.type === 'work' ? Briefcase : GraduationCap

                return (
                  <div
                    id={`exp-desktop-${exp.year}`}
                    key={exp.year}
                    onClick={() => setActiveYear(exp.year)}
                    className="relative group cursor-pointer"
                  >
                    <div
                      className={`absolute -left-6 sm:-left-8 -translate-x-1/2 top-6 sm:top-7 flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-full border transition-colors duration-300 z-10 ${
                        isActive
                          ? 'border-violet-600 bg-violet-600 text-white dark:border-violet-400 dark:bg-violet-400 dark:text-black shadow-md shadow-violet-500/30'
                          : 'border-slate-300 dark:border-white/20 bg-white dark:bg-[#151823] text-slate-500 dark:text-slate-400'
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5" />
                    </div>

                    <div
                      className={`rounded-3xl border p-6 sm:p-8 transition-colors duration-300 ${
                        isActive
                          ? 'border-slate-300 dark:border-white/25 bg-white dark:bg-[#151823] shadow-md ring-1 ring-violet-500/20 dark:ring-violet-400/20'
                          : 'border-slate-200/80 dark:border-white/10 bg-white/70 dark:bg-[#12151e]/70'
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                          <Calendar className="h-3.5 w-3.5" />
                          {exp.period}
                        </span>
                        <span
                          className={`rounded-full px-3 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                            exp.type === 'work'
                              ? 'bg-violet-100 dark:bg-violet-950/60 text-violet-700 dark:text-violet-300'
                              : 'bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300'
                          }`}
                        >
                          {exp.type === 'work' ? 'Professional' : 'Academic'}
                        </span>
                      </div>

                      <h3 className="mt-3 font-syne text-xl sm:text-2xl font-bold tracking-tight text-slate-950 dark:text-white transition-colors">
                        {exp.role}
                      </h3>

                      <p className="mt-1 text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-300">
                        {exp.company}
                      </p>

                      <ul className="mt-4 space-y-2 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                        {exp.description.map((item) => (
                          <li key={item} className="flex items-start gap-2 leading-relaxed">
                            <ArrowUpRight className="h-4 w-4 shrink-0 text-violet-600 dark:text-violet-400 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-6 flex flex-wrap gap-1.5 pt-4 border-t border-slate-100 dark:border-white/5">
                        {exp.skills.map((skill) => (
                          <span
                            key={skill}
                            className="rounded-md border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/5 px-2.5 py-1 text-[11px] font-semibold text-slate-700 dark:text-slate-300"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
