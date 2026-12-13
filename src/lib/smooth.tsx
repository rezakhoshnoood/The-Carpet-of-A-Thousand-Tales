import Lenis from 'lenis'
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'

type Target = string | number | HTMLElement

interface SmoothValue {
  lenis: Lenis | null
  scrollTo: (target: Target, offset?: number) => void
}

const SmoothContext = createContext<SmoothValue>({
  lenis: null,
  scrollTo: () => undefined,
})

export function SmoothScrollProvider({ children, paused = false }: { children: ReactNode; paused?: boolean }) {
  const [lenis, setLenis] = useState<Lenis | null>(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const instance = new Lenis({
      duration: 1.2,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    })
    let raf = 0
    const loop = (time: number) => {
      instance.raf(time)
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    setLenis(instance)
    return () => {
      cancelAnimationFrame(raf)
      instance.destroy()
      setLenis(null)
    }
  }, [])

  useEffect(() => {
    if (!lenis) return
    if (paused) lenis.stop()
    else lenis.start()
  }, [lenis, paused])

  const scrollTo = useCallback(
    (target: Target, offset = 0) => {
      if (lenis) {
        lenis.scrollTo(target, { offset, duration: 1.6 })
        return
      }
      if (typeof target === 'number') {
        window.scrollTo({ top: target, behavior: 'smooth' })
        return
      }
      const el = typeof target === 'string' ? document.querySelector(target) : target
      if (el instanceof HTMLElement) {
        const top = el.getBoundingClientRect().top + window.scrollY + offset
        window.scrollTo({ top, behavior: 'smooth' })
      }
    },
    [lenis],
  )

  const value = useMemo(() => ({ lenis, scrollTo }), [lenis, scrollTo])
  return <SmoothContext.Provider value={value}>{children}</SmoothContext.Provider>
}

export function useSmooth() {
  return useContext(SmoothContext)
}
