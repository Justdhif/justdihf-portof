import { motion } from 'framer-motion'
import { ArrowRight, Code2, Terminal, Sparkles } from 'lucide-react'
import { RoughHighlight } from './RoughHighlight'

const highlights = [
  {
    number: '02+',
    label: 'Years Coding',
    desc: 'Continuous learning & building',
  },
  {
    number: '10+',
    label: 'Projects Built',
    desc: 'Web apps & interactive UIs',
  },
  {
    number: '05+',
    label: 'Core Technologies',
    desc: 'Frontend & backend stacks',
  },
  {
    number: 'UTC+7',
    label: 'Based in Indonesia',
    desc: 'Open for remote opportunities',
  },
]

const pillars = [
  {
    icon: Code2,
    title: 'Frontend Engineering',
    desc: 'Crafting responsive, accessible, and high-performance interfaces with modern component frameworks and fluid motion.',
    stack: ['React', 'Next.js', 'Tailwind CSS', 'TypeScript'],
    accent: 'bg-violet-100 dark:bg-violet-950/60 text-violet-700 dark:text-violet-300 border border-violet-200/50 dark:border-violet-800/40',
  },
  {
    icon: Terminal,
    title: 'Backend Development',
    desc: 'Architecting robust server-side logic, structured RESTful endpoints, and efficient database communication.',
    stack: ['Laravel', 'Python', 'Golang', 'REST APIs'],
    accent: 'bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 border border-amber-200/50 dark:border-amber-800/40',
  },
  {
    icon: Sparkles,
    title: 'Workflow & Craft',
    desc: 'Bridging design prototypes with clean code standards, Git collaboration, and a user-first engineering mindset.',
    stack: ['Git & GitHub', 'Figma', 'Clean Code', 'Responsive UI'],
    accent: 'bg-sky-100 dark:bg-sky-950/60 text-sky-700 dark:text-sky-300 border border-sky-200/50 dark:border-sky-800/40',
  },
]

export function AboutSection() {
  return (
    <section
      id="about"
      className="flex min-h-screen flex-col justify-center border-t border-slate-200/60 dark:border-white/5 bg-[#f4f5f7] dark:bg-[#0e1118] px-6 py-24 lg:pl-24 xl:pl-28 2xl:pl-36 lg:pr-16 xl:pr-20 2xl:pr-28 transition-colors duration-300"
    >
      <div className="w-full">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col gap-3"
        >
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-slate-400 dark:text-slate-500">
            // ABOUT ME
          </span>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <h2 className="font-syne text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-slate-950 dark:text-white transition-colors">
              CURIOSITY TURNED INTO{' '}
              <RoughHighlight type="highlight" padding={[2, 8]} delay={450}>
                CRAFT
              </RoughHighlight>
              <span className="text-violet-600 dark:text-violet-400">.</span>
            </h2>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-800 dark:text-slate-200 shrink-0">
              Developer &amp; Student
            </p>
          </div>
        </motion.div>

        <div className="mt-12 grid gap-10 lg:grid-cols-[1.15fr_0.85fr] items-start">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-5 text-slate-600 dark:text-slate-300 leading-relaxed text-base sm:text-lg"
          >
            <p>
              I am an active undergraduate student with a focused commitment to software engineering. What began as curiosity for web design has evolved into hands-on craftsmanship across both modern frontend interfaces and scalable backend systems.
            </p>
            <p className="text-sm sm:text-base text-slate-500 dark:text-slate-400">
              I believe great software lives at the intersection of clean architecture, aesthetic precision, and reliable functionality. Whether implementing complex interactive state or designing backend APIs, my goal is to deliver digital experiences that feel effortless, intuitive, and performant.
            </p>
            <div className="pt-2">
              <a
                href="#contact"
                className="group inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-black dark:text-white transition hover:text-violet-600 dark:hover:text-violet-400"
              >
                <span className="border-b border-black dark:border-white group-hover:border-violet-600 dark:group-hover:border-violet-400 pb-0.5">
                  Get in touch for collaboration
                </span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1.5" />
              </a>
            </div>
          </motion.div>

          <div className="grid grid-cols-2 gap-3.5">
            {highlights.map((item, idx) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: 0.15 + idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
                className="rounded-2xl border border-slate-200/90 dark:border-white/10 bg-white/95 dark:bg-[#151823] p-4 sm:p-5 shadow-sm backdrop-blur-sm transition-all duration-300 hover:border-slate-300 dark:hover:border-white/20"
              >
                <span className="font-syne text-2xl sm:text-3xl font-black tracking-tight text-slate-950 dark:text-white">
                  {item.number}
                </span>
                <h3 className="mt-1.5 text-xs font-bold uppercase tracking-wider text-slate-800 dark:text-slate-200">
                  {item.label}
                </h3>
                <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {pillars.map((pillar, index) => {
            const Icon = pillar.icon
            return (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.6, delay: 0.1 + index * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="group flex flex-col justify-between rounded-3xl border border-slate-200/90 dark:border-white/10 bg-white dark:bg-[#151823] p-6 shadow-sm transition-all duration-300 hover:shadow-md dark:shadow-none hover:-translate-y-1 dark:hover:border-white/20"
              >
                <div>
                  <div className={`flex h-11 w-11 items-center justify-center rounded-2xl ${pillar.accent}`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 font-syne text-lg font-bold tracking-tight text-slate-950 dark:text-white transition-colors">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-1.5 pt-4 border-t border-slate-100 dark:border-white/5">
                  {pillar.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/5 px-2.5 py-1 text-[11px] font-semibold text-slate-700 dark:text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
