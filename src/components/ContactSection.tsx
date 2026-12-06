import { motion } from 'framer-motion'
import { ArrowRight, ArrowUpRight, Download } from 'lucide-react'
import { RoughHighlight } from './RoughHighlight'
import cvPdf from '../assets/CV Nadhif Ararya W.pdf'

export function ContactSection() {
  return (
    <section
      id="contact"
      className="flex min-h-screen flex-col justify-between border-t border-slate-200/60 dark:border-white/5 bg-white dark:bg-[#050508] px-6 pt-20 pb-8 lg:pl-24 xl:pl-28 2xl:pl-36 lg:pr-16 xl:pr-20 2xl:pr-28 transition-colors duration-300"
    >
      <div className="w-full">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-start max-w-5xl"
        >
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-slate-400 dark:text-slate-500">
            // GET IN TOUCH
          </span>

          <h2 className="mt-4 font-syne text-3xl sm:text-4xl lg:text-5xl xl:text-[3.5rem] font-black tracking-tight text-slate-950 dark:text-white leading-[1.12] transition-colors">
            Got a project?<br />
            Let&apos;s build it{' '}
            <RoughHighlight type="underline" strokeWidth={2.5} padding={2} delay={450}>
              together
            </RoughHighlight>
            <span className="text-violet-600 dark:text-violet-400">.</span>
          </h2>

          <p className="mt-5 max-w-xl text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
            I&apos;m taking on new freelance projects, internships, and engineering collaborations. Tell me what you&apos;re building and I&apos;ll get back to you within 24 hours.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-4">
            <a
              href="mailto:hello@justdhif.dev"
              className="group inline-flex items-center gap-3 rounded-full bg-black dark:bg-white text-white dark:text-black pl-6 pr-2 py-2 text-sm font-bold transition hover:bg-slate-800 dark:hover:bg-slate-200 shadow-md"
            >
              <span>Start a project</span>
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20 dark:bg-black text-white dark:text-white transition-transform group-hover:translate-x-0.5">
                <ArrowRight className="h-4 w-4" />
              </span>
            </a>

            <a
              href="#projects"
              className="inline-flex items-center rounded-full border border-slate-300 dark:border-white/20 bg-transparent px-6 py-3.5 text-sm font-bold text-slate-800 dark:text-white transition hover:border-slate-400 dark:hover:border-white/40 hover:bg-black/5 dark:hover:bg-white/5"
            >
              See my work
            </a>

            <a
              href={cvPdf}
              download="CV Nadhif Ararya W.pdf"
              aria-label="Download CV Nadhif Ararya W"
              className="group inline-flex items-center gap-2 rounded-full border border-slate-300 dark:border-white/20 bg-transparent px-6 py-3.5 text-sm font-bold text-slate-800 dark:text-white transition hover:border-violet-500 dark:hover:border-violet-400 hover:text-violet-600 dark:hover:text-violet-400 hover:bg-black/5 dark:hover:bg-white/5"
            >
              <Download className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
              <span>Download CV</span>
            </a>
          </div>
        </motion.div>

        <div className="mt-14 lg:mt-[4.5rem] border-t border-slate-300/80 dark:border-white/10" />

        <motion.footer
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 w-full transition-colors duration-300"
        >
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12 items-start justify-between">
            <div className="lg:col-span-5 space-y-4">
              <a href="#home" className="font-syne text-2xl font-black tracking-tight text-slate-950 dark:text-white transition-colors">
                JUSTDHIF<span className="text-violet-600 dark:text-violet-400">.</span>
              </a>
              <p className="text-xs font-bold uppercase tracking-wider text-slate-800 dark:text-slate-200">
                Developer &amp; Student
              </p>
              <p className="max-w-sm text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                Crafting responsive frontend interfaces and reliable backend systems with clean architecture and modern web precision.
              </p>
            </div>

            <div className="lg:col-span-3 space-y-3">
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-slate-400 dark:text-slate-500">
                Services &amp; Stack
              </p>
              <ul className="space-y-2 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                <li>Frontend Engineering</li>
                <li>Backend APIs &amp; Services</li>
                <li>Fullstack Applications</li>
                <li>UI/UX Design Systems</li>
                <li>React, Next.js, Laravel, Go</li>
              </ul>
            </div>

            <div className="lg:col-span-2 space-y-3">
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-slate-400 dark:text-slate-500">
                Navigate
              </p>
              <ul className="space-y-2 text-xs sm:text-sm font-medium">
                <li>
                  <a href="#home" className="text-slate-600 dark:text-slate-400 hover:text-black dark:hover:text-white transition-colors">
                    Home
                  </a>
                </li>
                <li>
                  <a href="#about" className="text-slate-600 dark:text-slate-400 hover:text-black dark:hover:text-white transition-colors">
                    About me
                  </a>
                </li>
                <li>
                  <a href="#projects" className="text-slate-600 dark:text-slate-400 hover:text-black dark:hover:text-white transition-colors">
                    Featured work
                  </a>
                </li>
                <li>
                  <a href="#experience" className="text-slate-600 dark:text-slate-400 hover:text-black dark:hover:text-white transition-colors">
                    Experience
                  </a>
                </li>
                <li>
                  <a href="#contact" className="text-slate-600 dark:text-slate-400 hover:text-black dark:hover:text-white transition-colors">
                    Contact
                  </a>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-2 space-y-3">
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-slate-400 dark:text-slate-500">
                Connect
              </p>
              <ul className="space-y-2 text-xs sm:text-sm font-medium">
                <li>
                  <a
                    href="https://github.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1.5 text-slate-600 dark:text-slate-400 hover:text-black dark:hover:text-white transition-colors"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </li>
                <li>
                  <a
                    href="https://linkedin.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1.5 text-slate-600 dark:text-slate-400 hover:text-black dark:hover:text-white transition-colors"
                  >
                    <span>LinkedIn</span>
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </li>
                <li>
                  <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1.5 text-slate-600 dark:text-slate-400 hover:text-black dark:hover:text-white transition-colors"
                  >
                    <span>Instagram</span>
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </li>
                <li>
                  <a
                    href="mailto:hello@justdhif.dev"
                    className="group inline-flex items-center gap-1.5 text-slate-600 dark:text-slate-400 hover:text-black dark:hover:text-white transition-colors"
                  >
                    <span>Email</span>
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-14 pt-8 border-t border-slate-200/60 dark:border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
            <p>© 2026 Justdhif. Designed and built with clean craft.</p>
            <a
              href="#home"
              className="group inline-flex items-center gap-1.5 font-semibold text-slate-700 dark:text-slate-300 hover:text-black dark:hover:text-white transition-colors"
            >
              <span>Back to top</span>
              <span className="transition-transform group-hover:-translate-y-0.5">↑</span>
            </a>
          </div>
        </motion.footer>
      </div>
    </section>
  )
}
