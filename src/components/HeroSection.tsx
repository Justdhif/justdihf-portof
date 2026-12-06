import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, Download } from 'lucide-react'
import heroBlack from '../assets/hero-section.png'
import heroWhite from '../assets/hero-section-white.png'
import cvPdf from '../assets/CV Nadhif Ararya W.pdf'
import { Navbar } from './Navbar'
import { RoughHighlight } from './RoughHighlight'

const rotatingWords = ['DEVELOPER', 'FRONTEND', 'BACKEND', 'CODER']

interface HeroSectionProps {
  theme: 'light' | 'dark'
}

export function HeroSection({ theme }: HeroSectionProps) {
  const [wordIndex, setWordIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setWordIndex((prev) => (prev + 1) % rotatingWords.length)
    }, 3600)
    return () => clearInterval(interval)
  }, [])

  return (
    <section
      id="home"
      className="relative mx-auto flex min-h-screen w-full flex-col justify-between items-center overflow-hidden bg-white dark:bg-[#050508] transition-colors duration-300"
    >
      <Navbar />

      <motion.div
        initial={{ y: 25, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-20 w-full max-w-7xl px-6 pt-1 pb-3 flex flex-col gap-3.5 lg:hidden"
      >
        <div className="flex flex-col">
          <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-slate-400 dark:text-slate-500">
            // WHO I AM
          </span>
          <h2 className="font-syne text-2xl font-black tracking-tight text-black dark:text-white mt-1 whitespace-nowrap transition-colors">
            <RoughHighlight type="underline" strokeWidth={2.5} padding={2} delay={1150}>
              JUSTDHIF
            </RoughHighlight>
            <span className="text-violet-600 dark:text-violet-400">.</span>
          </h2>
          <p className="mt-0.5 text-[11px] font-bold uppercase tracking-[0.16em] text-slate-800 dark:text-slate-200">
            Developer &amp; Student
          </p>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
            An active undergraduate student and passionate developer exploring both frontend interfaces and backend systems to craft responsive, reliable web applications.
          </p>
          <div className="mt-2.5 flex flex-wrap items-center gap-3.5">
            <a
              href="#about"
              className="group inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-black dark:text-white transition hover:text-violet-600 dark:hover:text-violet-400"
            >
              <span className="border-b border-black dark:border-white group-hover:border-violet-600 dark:group-hover:border-violet-400 pb-0.5">About me</span>
              <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href={cvPdf}
              download="CV Nadhif Ararya W.pdf"
              aria-label="Download CV Nadhif Ararya W"
              className="group inline-flex items-center gap-1.5 rounded-full border border-slate-300 dark:border-white/20 bg-white/80 dark:bg-white/5 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-slate-800 dark:text-white transition hover:border-violet-500 dark:hover:border-violet-400 hover:text-violet-600 dark:hover:text-violet-400 shadow-sm"
            >
              <Download className="h-3 w-3 transition-transform group-hover:translate-y-0.5" />
              <span>Download CV</span>
            </a>
          </div>
        </div>

        <div className="flex flex-col border-t border-slate-100 dark:border-white/10 pt-3">
          <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-slate-400 dark:text-slate-500">
            // CURRENT STATUS
          </span>
          <h2 className="font-syne text-2xl font-black tracking-tight text-black dark:text-white mt-1 whitespace-nowrap transition-colors">
            <RoughHighlight type="highlight" padding={[1, 6]} delay={1550}>
              AVAILABLE
            </RoughHighlight>
            <span className="text-violet-600 dark:text-violet-400">.</span>
          </h2>
          <p className="mt-0.5 text-[11px] font-bold uppercase tracking-[0.16em] text-slate-800 dark:text-slate-200">
            Open for Freelance &amp; Internships
          </p>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
            Based in Indonesia. Actively building end-to-end web solutions from dynamic frontend UIs to robust backend services.
          </p>

          <div className="mt-2.5 flex flex-wrap gap-1.5">
            {['React', 'Next.js', 'Laravel', 'Python', 'Golang'].map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-slate-200 dark:border-white/10 bg-white/80 dark:bg-white/5 px-2 py-0.5 text-[10px] font-semibold text-slate-700 dark:text-slate-300 shadow-sm"
              >
                {tech}
              </span>
            ))}
          </div>

          <a
            href="#contact"
            className="group mt-2.5 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-black dark:text-white transition hover:text-violet-600 dark:hover:text-violet-400 self-start"
          >
            <span className="border-b border-black dark:border-white group-hover:border-violet-600 dark:group-hover:border-violet-400 pb-0.5">Let&apos;s collaborate</span>
            <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-1" />
          </a>
        </div>
      </motion.div>

      <motion.div
        initial={{ x: -40, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.85, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
        className="pointer-events-auto absolute bottom-12 lg:bottom-16 xl:bottom-24 left-6 lg:left-24 xl:left-28 2xl:left-36 z-20 hidden lg:block max-w-[280px] xl:max-w-[320px] 2xl:max-w-[360px]"
      >
        <span className="text-xs font-bold uppercase tracking-[0.25em] text-slate-400 dark:text-slate-500">
          // WHO I AM
        </span>
        <h2 className="font-syne text-3xl xl:text-4xl font-black tracking-tight text-black dark:text-white mt-2 whitespace-nowrap transition-colors">
          <RoughHighlight type="underline" strokeWidth={2.5} padding={2} delay={1200}>
            JUSTDHIF
          </RoughHighlight>
          <span className="text-violet-600 dark:text-violet-400">.</span>
        </h2>
        <p className="mt-1.5 text-xs font-bold uppercase tracking-[0.18em] text-slate-800 dark:text-slate-200">
          Developer &amp; Student
        </p>
        <p className="mt-2.5 text-xs xl:text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
          An active undergraduate student and passionate developer exploring both frontend interfaces and backend systems. Combining clean code with modern architecture to craft responsive, performant, and reliable web applications.
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-4">
          <a
            href="#about"
            className="group inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-black dark:text-white transition hover:text-violet-600 dark:hover:text-violet-400"
          >
            <span className="border-b border-black dark:border-white group-hover:border-violet-600 dark:group-hover:border-violet-400 pb-0.5">Learn more about me</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1.5" />
          </a>
          <a
            href={cvPdf}
            download="CV Nadhif Ararya W.pdf"
            aria-label="Download CV Nadhif Ararya W"
            className="group inline-flex items-center gap-1.5 rounded-full border border-slate-300 dark:border-white/20 bg-white/80 dark:bg-white/5 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-slate-800 dark:text-white backdrop-blur-sm transition hover:border-violet-500 dark:hover:border-violet-400 hover:text-violet-600 dark:hover:text-violet-400 shadow-sm"
          >
            <Download className="h-3.5 w-3.5 transition-transform group-hover:translate-y-0.5" />
            <span>Download CV</span>
          </a>
        </div>
      </motion.div>

      <motion.div
        initial={{ x: 40, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.85, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
        className="pointer-events-auto absolute bottom-12 lg:bottom-16 xl:bottom-24 right-6 lg:right-16 xl:right-20 2xl:right-28 z-20 hidden lg:block max-w-[280px] xl:max-w-[320px] 2xl:max-w-[360px] text-left"
      >
        <span className="text-xs font-bold uppercase tracking-[0.25em] text-slate-400 dark:text-slate-500">
          // CURRENT STATUS
        </span>
        <h2 className="font-syne text-3xl xl:text-4xl font-black tracking-tight text-black dark:text-white mt-2 whitespace-nowrap transition-colors">
          <RoughHighlight type="highlight" padding={[2, 6]} delay={1600}>
            AVAILABLE
          </RoughHighlight>
          <span className="text-violet-600 dark:text-violet-400">.</span>
        </h2>
        <p className="mt-1.5 text-xs font-bold uppercase tracking-[0.18em] text-slate-800 dark:text-slate-200">
          Open for Freelance &amp; Internships
        </p>
        <p className="mt-2.5 text-xs xl:text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
          Based in Indonesia. Actively building end-to-end web solutions from dynamic frontend UIs to robust backend services.
        </p>

        <div className="mt-3.5 flex flex-wrap gap-1.5">
          {['React', 'Next.js', 'Laravel', 'Python', 'Golang'].map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-slate-200 dark:border-white/10 bg-white/80 dark:bg-white/5 px-2.5 py-1 text-[11px] font-semibold text-slate-700 dark:text-slate-300 backdrop-blur-sm shadow-sm"
            >
              {tech}
            </span>
          ))}
        </div>

        <a
          href="#contact"
          className="group mt-4 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-black dark:text-white transition hover:text-violet-600 dark:hover:text-violet-400"
        >
          <span className="border-b border-black dark:border-white group-hover:border-violet-600 dark:group-hover:border-violet-400 pb-0.5">Let&apos;s collaborate</span>
          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1.5" />
        </a>
      </motion.div>

      <div className="pointer-events-none absolute inset-0 z-0 hidden lg:flex items-center justify-center overflow-hidden select-none">
        <AnimatePresence mode="wait">
          <motion.h1
            key={wordIndex}
            initial={{ y: 30, opacity: 0, filter: 'blur(6px)' }}
            animate={{ y: 0, opacity: 1, filter: 'blur(0px)' }}
            exit={{ y: -30, opacity: 0, filter: 'blur(6px)' }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="font-syne text-7xl lg:text-8xl xl:text-9xl 2xl:text-[9.5rem] font-black uppercase tracking-tight text-slate-900/10 dark:text-white/10 leading-none whitespace-nowrap text-center transition-colors"
          >
            {rotatingWords[wordIndex]}
          </motion.h1>
        </AnimatePresence>
      </div>

      <motion.div
        initial={{ y: 55, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1.0, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 flex justify-center items-end flex-1 lg:flex-none h-[50vh] sm:h-[62vh] lg:h-[88vh] w-full max-w-5xl mx-auto overflow-hidden"
      >
        <motion.img
          src={heroBlack}
          alt="Justdhif portrait in light mode"
          width="768"
          height="1024"
          fetchPriority="high"
          decoding="async"
          initial={false}
          animate={{
            opacity: theme === 'light' ? 1 : 0,
            filter: theme === 'light' ? 'blur(0px)' : 'blur(1.5px)',
          }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="absolute bottom-0 h-full w-auto max-h-full object-contain object-bottom scale-100 sm:scale-105 lg:scale-[1.08] origin-bottom select-none pointer-events-none"
        />

        <motion.img
          src={heroWhite}
          alt="Justdhif portrait in dark mode"
          width="768"
          height="1024"
          fetchPriority="high"
          decoding="async"
          initial={false}
          animate={{
            opacity: theme === 'dark' ? 1 : 0,
            filter: theme === 'dark' ? 'blur(0px)' : 'blur(1.5px)',
          }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="absolute bottom-0 h-full w-auto max-h-full object-contain object-bottom scale-100 sm:scale-105 lg:scale-[1.08] origin-bottom select-none pointer-events-none"
        />
      </motion.div>
    </section>
  )
}
