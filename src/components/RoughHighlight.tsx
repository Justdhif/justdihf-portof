import { useEffect, useRef, useState, type ReactNode } from 'react'
import { annotate } from 'rough-notation'

type RoughAnnotationConfig = Parameters<typeof annotate>[1]

interface RoughHighlightProps {
  children: ReactNode
  type?: RoughAnnotationConfig['type']
  color?: string
  darkColor?: string
  strokeWidth?: number
  padding?: RoughAnnotationConfig['padding']
  iterations?: number
  delay?: number
  animationDuration?: number
  className?: string
}

function getBrandColors(type: RoughAnnotationConfig['type']) {
  if (type === 'highlight') {
    return {
      light: 'rgba(139, 92, 246, 0.28)',
      dark: 'rgba(167, 139, 250, 0.28)',
    }
  }
  return {
    light: '#7c3aed',
    dark: '#a78bfa',
  }
}

export function RoughHighlight({
  children,
  type = 'highlight',
  color,
  darkColor,
  strokeWidth = 2.5,
  padding = 4,
  iterations = 2,
  delay = 400,
  animationDuration = 700,
  className = '',
}: RoughHighlightProps) {
  const elementRef = useRef<HTMLSpanElement>(null)
  const hasShownRef = useRef(false)
  const [isDark, setIsDark] = useState(() =>
    typeof document !== 'undefined' ? document.documentElement.classList.contains('dark') : false,
  )

  useEffect(() => {
    const root = document.documentElement
    const updateTheme = () => {
      setIsDark(root.classList.contains('dark'))
    }
    updateTheme()

    const themeObserver = new MutationObserver(updateTheme)
    themeObserver.observe(root, { attributes: true, attributeFilter: ['class'] })

    return () => themeObserver.disconnect()
  }, [])

  const defaults = getBrandColors(type)
  const activeColor = isDark ? (darkColor ?? defaults.dark) : (color ?? defaults.light)
  const paddingKey = Array.isArray(padding) ? padding.join(',') : String(padding)

  useEffect(() => {
    const element = elementRef.current
    if (!element) return

    const normalizedPadding = paddingKey.includes(',')
      ? (paddingKey.split(',').map(Number) as RoughAnnotationConfig['padding'])
      : Number(paddingKey)

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const annotation = annotate(element, {
      type,
      color: activeColor,
      strokeWidth,
      padding: normalizedPadding,
      iterations,
      animate: !prefersReducedMotion && !hasShownRef.current,
      animationDuration,
    })

    if (hasShownRef.current) {
      annotation.show()
      return () => {
        annotation.remove()
      }
    }

    let showTimerId: number | undefined

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0]
        if (!entry?.isIntersecting) return

        observer.disconnect()
        showTimerId = window.setTimeout(() => {
          hasShownRef.current = true
          annotation.show()
        }, delay)
      },
      { threshold: 0.2 },
    )

    observer.observe(element)

    return () => {
      observer.disconnect()
      if (showTimerId !== undefined) {
        window.clearTimeout(showTimerId)
      }
      annotation.remove()
    }
  }, [type, activeColor, strokeWidth, paddingKey, iterations, delay, animationDuration])

  return (
    <span className={`relative inline-block ${className}`.trim()}>
      <span ref={elementRef} className="relative z-10 inline-block">
        {children}
      </span>
    </span>
  )
}
