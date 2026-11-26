import { motion, useScroll } from 'framer-motion'

export function ScrollProgress() {
  const { scrollYProgress } = useScroll()

  return (
    <div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 z-[100] h-[2.5px] w-full bg-slate-100/60 dark:bg-white/10 pointer-events-none transition-colors duration-300"
    >
      <motion.div
        className="h-full w-full bg-black dark:bg-white origin-left transition-colors duration-300"
        style={{ scaleX: scrollYProgress }}
      />
    </div>
  )
}
