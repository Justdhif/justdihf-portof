import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Home, User, FolderKanban, Briefcase, Mail, ChevronLeft, type LucideIcon } from 'lucide-react'

interface NavItem {
  id: string
  label: string
  icon: LucideIcon
}

const navItems: NavItem[] = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'about', label: 'About', icon: User },
  { id: 'projects', label: 'Projects', icon: FolderKanban },
  { id: 'experience', label: 'Experience', icon: Briefcase },
  { id: 'contact', label: 'Contact', icon: Mail },
]

const springTransition = {
  type: 'spring' as const,
  stiffness: 350,
  damping: 26,
}

const listVariants = {
  open: {
    transition: {
      staggerChildren: 0.045,
      delayChildren: 0.02,
    },
  },
  closed: {
    transition: {
      staggerChildren: 0.045,
      staggerDirection: -1,
    },
  },
}

const itemVariants = {
  open: {
    opacity: 1,
    scale: 1,
    x: 0,
    pointerEvents: 'auto' as const,
    transition: springTransition,
  },
  closed: {
    opacity: 0,
    scale: 0.6,
    x: -28,
    pointerEvents: 'none' as const,
    transition: springTransition,
  },
}

export function FloatingNav() {
  const [activeSection, setActiveSection] = useState('home')
  const [isManualHidden, setIsManualHidden] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY
      const innerHeight = window.innerHeight
      const scrollHeight = document.documentElement.scrollHeight
      const isAtTop = scrollY <= 30
      const isAtBottom = innerHeight + scrollY >= scrollHeight - 30

      if (isAtBottom) {
        setActiveSection('contact')
      } else if (isAtTop) {
        setActiveSection('home')
      } else {
        const midPoint = innerHeight * 0.45
        for (const item of navItems) {
          const element = document.getElementById(item.id)
          if (element) {
            const rect = element.getBoundingClientRect()
            if (rect.top <= midPoint && rect.bottom >= midPoint) {
              setActiveSection(item.id)
              break
            }
          }
        }
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()

    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  return (
    <aside
      aria-label="Floating Navigation"
      className="fixed left-4 sm:left-5 lg:left-6 top-1/2 -translate-y-1/2 z-50 pointer-events-none hidden lg:block"
    >
      <motion.nav
        variants={listVariants}
        initial="open"
        animate={isManualHidden ? 'closed' : 'open'}
        className="flex flex-col items-center gap-3 pointer-events-auto"
      >
        <div className="relative group flex items-center pb-0.5">
          <motion.button
            type="button"
            whileTap={{ scale: 0.88 }}
            whileHover={{ scale: 1.1 }}
            onClick={() => setIsManualHidden(!isManualHidden)}
            aria-label={isManualHidden ? 'Show navigation' : 'Hide navigation'}
            className="flex h-8 w-8 items-center justify-center rounded-full bg-white/90 dark:bg-[#14161d]/90 backdrop-blur-sm text-slate-500 dark:text-slate-400 hover:text-black dark:hover:text-white hover:bg-white dark:hover:bg-[#1a1d26] border border-slate-200/80 dark:border-white/10 shadow-sm hover:shadow-md transition-all"
          >
            <motion.div
              animate={{ rotate: isManualHidden ? 180 : 0 }}
              transition={springTransition}
            >
              <ChevronLeft className="h-4 w-4" />
            </motion.div>
          </motion.button>

          <div
            role="tooltip"
            className="pointer-events-none absolute left-full ml-3 hidden sm:flex items-center rounded-lg bg-black dark:bg-white px-2.5 py-1 text-[11px] font-semibold text-white dark:text-black shadow-xl opacity-0 -translate-x-2 transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0 group-hover:pointer-events-auto whitespace-nowrap z-50"
          >
            <div className="absolute right-full top-1/2 -translate-y-1/2 border-4 border-transparent border-r-black dark:border-r-white" />
            <span>{isManualHidden ? 'Show navigation' : 'Hide navigation'}</span>
          </div>
        </div>

        {navItems.map((item) => {
          const Icon = item.icon
          const isActive = activeSection === item.id

          return (
            <motion.div
              key={item.id}
              variants={itemVariants}
              className="relative group flex items-center"
            >
              <a
                href={`#${item.id}`}
                aria-label={item.label}
                aria-current={isActive ? 'page' : undefined}
                onClick={() => setActiveSection(item.id)}
                className={`relative flex h-11 w-11 items-center justify-center rounded-full transition-all duration-300 focus-visible:ring-2 focus-visible:ring-violet-500 ${
                  isActive
                    ? 'bg-black text-white dark:bg-white dark:text-black shadow-lg shadow-black/20 dark:shadow-white/10 scale-105 ring-2 ring-black/10 dark:ring-white/20'
                    : 'bg-white/90 dark:bg-[#14161d]/90 backdrop-blur-sm text-slate-600 dark:text-slate-400 hover:text-black dark:hover:text-white hover:bg-white dark:hover:bg-[#1a1d26] border border-slate-200/90 dark:border-white/10 shadow-sm hover:shadow-md hover:scale-105'
                }`}
              >
                <Icon className="h-5 w-5 transition-transform duration-200 group-hover:scale-110" />
              </a>

              <div
                role="tooltip"
                className="pointer-events-none absolute left-full ml-3.5 hidden sm:flex items-center rounded-lg bg-black dark:bg-white px-3 py-1.5 text-xs font-semibold text-white dark:text-black shadow-xl opacity-0 -translate-x-2 transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0 group-hover:pointer-events-auto whitespace-nowrap z-50"
              >
                <div className="absolute right-full top-1/2 -translate-y-1/2 border-4 border-transparent border-r-black dark:border-r-white" />
                <span>{item.label}</span>
              </div>
            </motion.div>
          )
        })}
      </motion.nav>
    </aside>
  )
}
