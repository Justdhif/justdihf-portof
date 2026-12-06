import { useRef, useState } from 'react'
import { motion, useMotionValue, useTransform, animate } from 'framer-motion'

interface ThemePullCordProps {
  theme: 'light' | 'dark'
  toggleTheme: () => void
}

export function ThemePullCord({ theme, toggleTheme }: ThemePullCordProps) {
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const isAnimating = useRef(false)
  const wasDragged = useRef(false)
  const [isHovered, setIsHovered] = useState(false)

  const cordPath = useTransform([x, y], ([latestX, latestY]) => {
    const dx = Number(latestX)
    const dy = Number(latestY)
    const endX = 8 + dx
    const endY = Math.max(8, 72 + dy)
    const sag = Math.min(22, Math.abs(dx) * 0.28)
    const ctrlX = 8 + dx * 0.35
    const ctrlY = endY * 0.55 + sag
    return `M 8 0 Q ${ctrlX} ${ctrlY} ${endX} ${endY}`
  })

  const handleRotate = useTransform([x, y], ([latestX, latestY]) => {
    const dx = Number(latestX)
    const dy = Number(latestY)
    const span = 72 + Math.max(0, dy)
    const angle = (dx / span) * -38
    return Math.max(-28, Math.min(28, angle))
  })

  const triggerSnapClick = () => {
    if (isAnimating.current) return
    isAnimating.current = true

    toggleTheme()

    animate(x, 0, {
      type: 'spring',
      stiffness: 420,
      damping: 14,
    })

    animate(y, [0, 30, -5, 0], {
      duration: 0.28,
      times: [0, 0.35, 0.75, 1],
      ease: ['easeOut', 'easeIn', 'easeOut'],
      onComplete: () => {
        isAnimating.current = false
      },
    })
  }

  const handleDragStart = () => {
    wasDragged.current = true
  }

  const handleDragEnd = (
    _: unknown,
    info: { offset: { x: number; y: number }; velocity: { x: number; y: number } },
  ) => {
    setTimeout(() => {
      wasDragged.current = false
    }, 60)

    const pullDistance = Math.hypot(info.offset.x, info.offset.y)
    const pullSpeed = Math.hypot(info.velocity.x, info.velocity.y)
    const shouldToggle =
      info.offset.y > 18 ||
      (pullDistance > 28 && info.offset.y > 6) ||
      info.velocity.y > 120 ||
      (pullSpeed > 260 && info.offset.y > 4)

    if (shouldToggle) {
      toggleTheme()
    }

    const springConfig = {
      type: 'spring' as const,
      stiffness: 420,
      damping: 13,
      mass: 0.65,
    }

    animate(x, 0, springConfig)
    animate(y, 0, springConfig)
  }

  const handleClick = () => {
    if (wasDragged.current) return
    triggerSnapClick()
  }

  return (
    <div className="fixed top-0 right-6 sm:right-10 lg:right-16 z-50 pointer-events-auto select-none flex flex-col items-center">
      <div className="w-3.5 h-1.5 rounded-b-md bg-slate-400 dark:bg-slate-600 shadow-sm" />

      <svg
        className="w-4 overflow-visible text-slate-400 dark:text-slate-500 transition-colors pointer-events-none"
        style={{ height: 72 }}
      >
        <motion.path
          d={cordPath}
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeDasharray="3 3.5"
          strokeLinecap="round"
        />
      </svg>

      <motion.div
        style={{ x, y, rotate: handleRotate }}
        drag
        dragConstraints={{ top: -8, bottom: 56, left: -80, right: 32 }}
        dragElastic={0.28}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
        onClick={handleClick}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault()
            triggerSnapClick()
          }
        }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        role="button"
        tabIndex={0}
        className="relative -mt-1 flex flex-col items-center cursor-grab active:cursor-grabbing focus-visible:ring-2 focus-visible:ring-violet-500 rounded-full outline-none origin-top touch-none"
        aria-label={theme === 'dark' ? 'Tarik saklar untuk menyalakan mode terang' : 'Tarik saklar untuk menyalakan mode gelap'}
      >
        <div
          className={`relative flex flex-col items-center justify-center w-5 h-8 rounded-full border transition-all duration-300 shadow-md ${
            theme === 'dark'
              ? 'bg-gradient-to-b from-slate-700 via-slate-800 to-slate-900 border-white/20 shadow-black/50 text-slate-300'
              : 'bg-gradient-to-b from-amber-300 via-amber-400 to-amber-500 border-amber-300 shadow-amber-500/40 text-amber-950'
          }`}
        >
          <div
            className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
              theme === 'dark'
                ? 'bg-slate-400 shadow-[0_0_4px_white/40]'
                : 'bg-white shadow-[0_0_8px_white] animate-pulse'
            }`}
          />
          <div
            className={`mt-1.5 w-3 h-0.5 rounded-full ${
              theme === 'dark' ? 'bg-slate-600' : 'bg-amber-600/60'
            }`}
          />
        </div>

        <motion.div
          initial={{ opacity: 0, y: -4, scale: 0.9 }}
          animate={{
            opacity: isHovered ? 1 : 0,
            y: isHovered ? 0 : -4,
            scale: isHovered ? 1 : 0.9,
          }}
          transition={{ duration: 0.15 }}
          className="pointer-events-none absolute top-full mt-2 right-0 hidden sm:flex flex-col items-end whitespace-nowrap"
        >
          <div className="mr-2 border-4 border-transparent border-b-black dark:border-b-white" />
          <div className="rounded-lg bg-black dark:bg-white px-2.5 py-1 text-[10px] font-bold text-white dark:text-black shadow-xl tracking-tight">
            {theme === 'dark' ? 'Tarik untuk nyalakan lampu' : 'Tarik untuk matikan lampu'}
          </div>
        </motion.div>
      </motion.div>
    </div>
  )
}
