import { createContext, useContext, useEffect, useRef, useState } from 'react'
import type { PointerEvent, ReactNode } from 'react'
import { motion, MotionConfig, useMotionValue, useSpring, useTransform } from 'framer-motion'

const SummerMotionContext = createContext({ enabled: false, active: false })
const PRESS_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1]
const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1]

export function SummerMotionProvider({ children }: { children: ReactNode }) {
  const [enabled, setEnabled] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [visible, setVisible] = useState(() => !document.hidden)
  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setEnabled(!preference.matches)
    update()
    preference.addEventListener('change', update)
    return () => preference.removeEventListener('change', update)
  }, [])
  useEffect(() => {
    const update = () => setVisible(!document.hidden)
    document.addEventListener('visibilitychange', update)
    return () => document.removeEventListener('visibilitychange', update)
  }, [])
  return <SummerMotionContext.Provider value={{ enabled, active: enabled && visible }}>
    <MotionConfig reducedMotion={enabled ? 'never' : 'always'}>{children}</MotionConfig>
  </SummerMotionContext.Provider>
}

export function useSummerMotion() {
  return useContext(SummerMotionContext)
}

export function useSummerScene() {
  const { active } = useSummerMotion()
  const ref = useRef<HTMLDivElement>(null)
  const [inView, setInView] = useState(true)
  useEffect(() => {
    if (!ref.current || typeof IntersectionObserver === 'undefined') return
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: .05 })
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])
  return { ref, moving: active && inView }
}

export function usePaperTilt() {
  const { active } = useSummerMotion()
  const horizontal = useMotionValue(0)
  const vertical = useMotionValue(0)
  const rotateX = useSpring(useTransform(vertical, [-1, 1], [3, -3]), { stiffness: 90, damping: 25 })
  const rotateY = useSpring(useTransform(horizontal, [-1, 1], [-3, 3]), { stiffness: 90, damping: 25 })
  const x = useSpring(useTransform(horizontal, [-1, 1], [-6, 6]), { stiffness: 90, damping: 25 })
  const reset = () => { horizontal.set(0); vertical.set(0) }
  function onPointerMove(event: PointerEvent<HTMLDivElement>) {
    if (!active || event.pointerType !== 'mouse' || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    const rect = event.currentTarget.getBoundingClientRect()
    horizontal.set(Math.max(-1, Math.min(1, (event.clientX - rect.left) / rect.width * 2 - 1)))
    vertical.set(Math.max(-1, Math.min(1, (event.clientY - rect.top) / rect.height * 2 - 1)))
  }
  return { onPointerMove, onPointerLeave: reset, style: { rotateX: active ? rotateX : 0, rotateY: active ? rotateY : 0, x: active ? x : 0 } }
}

export function PaperSheet({ children, className }: { children: ReactNode; className?: string }) {
  const { enabled } = useSummerMotion()
  const [settled, setSettled] = useState(!enabled)
  useEffect(() => {
    if (!enabled) setSettled(true)
  }, [enabled])
  return <motion.div
    className={className}
    initial={enabled ? { opacity: 0, y: 34, rotateX: 3.5, scale: 0.988 } : false}
    animate={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
    transition={{ duration: enabled ? 0.9 : 0, ease: PRESS_EASE }}
    onAnimationComplete={() => setSettled(true)}
    style={settled ? { transform: 'none' } : { transformOrigin: 'top center' }}
  >{children}</motion.div>
}

function PageSheetInner({ animateEntrance, children }: { animateEntrance: boolean; children: ReactNode }) {
  const { enabled } = useSummerMotion()
  const shouldAnimate = enabled && animateEntrance
  const [settled, setSettled] = useState(!shouldAnimate)
  useEffect(() => {
    if (!shouldAnimate) setSettled(true)
  }, [shouldAnimate])
  return <motion.div
    className="summer-page-sheet"
    initial={shouldAnimate ? { opacity: 0, y: 12 } : false}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: shouldAnimate ? 0.38 : 0, ease: EDITORIAL_EASE }}
    onAnimationComplete={() => setSettled(true)}
    style={settled ? { transform: 'none' } : undefined}
  >{children}</motion.div>
}

export function PageSheetTransition({ routeKey, children }: { routeKey: string; children: ReactNode }) {
  const initialKey = useRef(routeKey)
  const hasNavigated = useRef(false)
  if (routeKey !== initialKey.current) hasNavigated.current = true
  return <PageSheetInner key={routeKey} animateEntrance={hasNavigated.current}>{children}</PageSheetInner>
}

export function EditorialRule({ className = 'summer-ink-rule', delay = 0, inView = false }: { className?: string; delay?: number; inView?: boolean }) {
  const { enabled } = useSummerMotion()
  const animateInView = inView && enabled && typeof IntersectionObserver !== 'undefined'
  if (inView) {
    return <motion.div
      aria-hidden="true"
      className={className}
      initial={animateInView ? { scaleX: 0 } : false}
      whileInView={animateInView ? { scaleX: 1 } : undefined}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: animateInView ? 0.7 : 0, delay: animateInView ? delay : 0, ease: EDITORIAL_EASE }}
      style={{ transformOrigin: 'left center' }}
    />
  }
  return <motion.div
    aria-hidden="true"
    className={className}
    initial={enabled ? { scaleX: 0 } : false}
    animate={{ scaleX: 1 }}
    transition={{ duration: enabled ? 0.7 : 0, delay: enabled ? delay : 0, ease: EDITORIAL_EASE }}
    style={{ transformOrigin: 'left center' }}
  />
}

export function MaskedInkLine({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const { enabled } = useSummerMotion()
  return <span className={className ? `summer-ink-mask ${className}` : 'summer-ink-mask'}>
    <motion.span
      style={{ display: 'block' }}
      initial={enabled ? { y: '105%', opacity: 0 } : false}
      animate={{ y: '0%', opacity: 1 }}
      transition={{ duration: enabled ? 0.72 : 0, delay: enabled ? delay : 0, ease: PRESS_EASE }}
    >{children}</motion.span>
  </span>
}

export function PaperReveal({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const { enabled } = useSummerMotion()
  const reveal = enabled && typeof IntersectionObserver !== 'undefined'
  return <motion.div
    className={className}
    initial={reveal ? { opacity: 0, y: 20 } : false}
    whileInView={reveal ? { opacity: 1, y: 0 } : undefined}
    viewport={{ once: true, amount: 0.12 }}
    transition={{ duration: reveal ? 0.62 : 0, delay: reveal ? delay : 0, ease: EDITORIAL_EASE }}
  >{children}</motion.div>
}
