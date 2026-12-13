import { motion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { useI18n } from '@/i18n'
import { digits, EASE, EASE_IN_OUT } from '@/lib/motion'
import { CalligraphyLogo } from './Calligraphy'
import { EightStar } from './ornaments'

const STRIPS = 8
const THREADS = 36
const DURATION = 2300

/** Intro: loom threads are strung, the calligraphy is woven, then the curtain lifts strip by strip */
export function Preloader({ onReveal, onDone }: { onReveal: () => void; onDone: () => void }) {
  const { t, isFa } = useI18n()
  const [count, setCount] = useState(0)
  const [exiting, setExiting] = useState(false)
  const cb = useRef({ onReveal, onDone })
  cb.current = { onReveal, onDone }

  useEffect(() => {
    let raf = 0
    let cancelled = false
    const start = performance.now()
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / DURATION)
      setCount(Math.round((1 - Math.pow(1 - p, 3)) * 1000))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)

    const wait = (ms: number) => new Promise<void>((r) => window.setTimeout(r, ms))
    const fontsReady = document.fonts ? document.fonts.ready.then(() => undefined) : Promise.resolve()
    Promise.all([wait(DURATION + 250), Promise.race([fontsReady, wait(2600)])]).then(() => {
      if (cancelled) return
      setExiting(true)
      window.setTimeout(() => !cancelled && cb.current.onReveal(), 420)
    })
    return () => {
      cancelled = true
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <div className="fixed inset-0 z-[200]" aria-hidden={exiting}>
      <div className="absolute inset-0 flex">
        {Array.from({ length: STRIPS }).map((_, i) => (
          <motion.div
            key={i}
            className="relative h-full flex-1 bg-[#0b0a09]"
            initial={{ y: '0%' }}
            animate={exiting ? { y: '-100%' } : { y: '0%' }}
            transition={{ duration: 1, delay: exiting ? 0.35 + i * 0.06 : 0, ease: EASE_IN_OUT }}
            onAnimationComplete={() => {
              if (exiting && i === STRIPS - 1) cb.current.onDone()
            }}
          >
            <span className="absolute inset-x-0 bottom-0 h-px bg-gold/40" />
          </motion.div>
        ))}
      </div>

      {/* warp threads */}
      <motion.div
        className="pointer-events-none absolute inset-0 flex justify-between px-[4vw]"
        animate={exiting ? { opacity: 0 } : { opacity: 1 }}
        transition={{ duration: 0.4 }}
      >
        {Array.from({ length: THREADS }).map((_, i) => (
          <motion.span
            key={i}
            className="block h-full w-px origin-top bg-linear-to-b from-gold/0 via-gold/25 to-gold/0"
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 1 }}
            transition={{ duration: 1.4, delay: i * 0.025, ease: EASE }}
          />
        ))}
      </motion.div>

      {/* weft shuttle */}
      {!exiting && (
        <motion.div
          className="pointer-events-none absolute inset-x-0 h-px bg-linear-to-r from-transparent via-gold to-transparent"
          initial={{ top: '0%', opacity: 0 }}
          animate={{ top: ['0%', '100%'], opacity: [0, 1, 0] }}
          transition={{ duration: 2.2, ease: 'easeInOut' }}
        />
      )}

      <motion.div
        className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center"
        animate={exiting ? { opacity: 0, y: -30 } : { opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: EASE }}
      >
        <motion.div
          initial={{ rotate: -90, scale: 0.5, opacity: 0 }}
          animate={{ rotate: 0, scale: 1, opacity: 1 }}
          transition={{ duration: 1.4, ease: EASE }}
          className="text-gold"
        >
          <EightStar outline className="h-12 w-12" />
        </motion.div>
        <div className="mt-2 w-[min(80vw,420px)]">
          <CalligraphyLogo play delay={0.25} />
        </div>
        <div className="font-en text-[10px] uppercase tracking-[0.5em] text-ivory/50 sm:text-[11px]">The Carpet of a Thousand Tales</div>
        <div className="mt-10 flex items-baseline gap-3 text-ivory/70">
          <span className="font-display text-5xl tabular-nums text-ivory">{digits(count.toString().padStart(4, '0'), isFa)}</span>
          <span className="text-xs ltr:uppercase ltr:tracking-[0.3em]">{t.preloader.tales}</span>
        </div>
        <div className="mt-4 h-px w-48 overflow-hidden bg-white/10">
          <div className="h-full bg-gold" style={{ width: `${count / 10}%` }} />
        </div>
        <div className="mt-4 text-[11px] text-ivory/45 ltr:uppercase ltr:tracking-[0.3em]">{t.preloader.weaving}</div>
      </motion.div>
    </div>
  )
}
