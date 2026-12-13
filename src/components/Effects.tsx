import { motion, useMotionValue, useScroll, useSpring } from 'framer-motion'
import { useEffect, useState } from 'react'
import { useI18n } from '@/i18n'

export function ScrollProgress() {
  const { isFa } = useI18n()
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 })
  return (
    <motion.div
      className="fixed inset-x-0 top-0 z-[90] h-[2px] bg-linear-to-r from-crimson via-gold to-gold-light"
      style={{ scaleX, transformOrigin: isFa ? '100% 50%' : '0% 50%' }}
    />
  )
}

type CursorMode = 'hidden' | 'idle' | 'hover' | 'play'

/** Soft golden ring that follows the pointer (desktop only) */
export function CursorFollower() {
  const { t } = useI18n()
  const x = useMotionValue(-200)
  const y = useMotionValue(-200)
  const sx = useSpring(x, { stiffness: 380, damping: 34, mass: 0.5 })
  const sy = useSpring(y, { stiffness: 380, damping: 34, mass: 0.5 })
  const [mode, setMode] = useState<CursorMode>('hidden')
  const [enabled, setEnabled] = useState(false)

  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    setEnabled(true)
    const move = (e: PointerEvent) => {
      x.set(e.clientX)
      y.set(e.clientY)
      const el = e.target instanceof Element ? e.target : null
      const custom = el?.closest('[data-cursor]')?.getAttribute('data-cursor')
      if (custom === 'play') setMode('play')
      else if (el?.closest('a,button,[role="button"],input,label,select')) setMode('hover')
      else setMode('idle')
    }
    const leave = () => setMode('hidden')
    window.addEventListener('pointermove', move, { passive: true })
    document.documentElement.addEventListener('pointerleave', leave)
    return () => {
      window.removeEventListener('pointermove', move)
      document.documentElement.removeEventListener('pointerleave', leave)
    }
  }, [x, y])

  if (!enabled) return null
  const size = mode === 'play' ? 86 : mode === 'hover' ? 52 : 30

  return (
    <>
      <motion.div aria-hidden className="pointer-events-none fixed left-0 top-0 z-[95]" style={{ x: sx, y: sy }}>
        <motion.div
          className="flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-gold/70 text-[11px] font-semibold text-ink"
          animate={{
            width: size,
            height: size,
            opacity: mode === 'hidden' ? 0 : 1,
            backgroundColor:
              mode === 'play' ? 'rgba(212,162,76,0.95)' : mode === 'hover' ? 'rgba(212,162,76,0.14)' : 'rgba(212,162,76,0)',
          }}
          transition={{ type: 'spring', stiffness: 300, damping: 26 }}
        >
          {mode === 'play' && <span>{t.film.play}</span>}
        </motion.div>
      </motion.div>
      <motion.div aria-hidden className="pointer-events-none fixed left-0 top-0 z-[96]" style={{ x, y }}>
        <div
          className="h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold transition-opacity"
          style={{ opacity: mode === 'hidden' || mode === 'play' ? 0 : 1 }}
        />
      </motion.div>
    </>
  )
}
