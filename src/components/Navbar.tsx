import { motion } from 'framer-motion'

export function Navbar() {
  return (
    <motion.nav
      initial={{ y: -25, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="relative z-30 mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-5 lg:px-12 bg-transparent"
    >
      <a href="#home" className="font-syne text-xl font-bold tracking-tight text-black dark:text-white transition-colors">
        JUSTDHIF<span className="text-violet-600 dark:text-violet-400">.</span>
      </a>

      <div className="flex items-center gap-3">
        <a
          href="mailto:hello@justdhif.dev"
          className="rounded-full border border-slate-900 dark:border-white/20 bg-black dark:bg-white px-5 py-2 text-xs font-bold text-white dark:text-black uppercase tracking-wider transition hover:bg-slate-800 dark:hover:bg-slate-200"
        >
          Let&apos;s talk
        </a>
      </div>
    </motion.nav>
  )
}
