import { AnimatePresence, motion, useMotionValue, useSpring } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { useRef, useState, type PointerEvent as ReactPointerEvent, type ReactNode } from 'react'
import { IMG, SITE } from '@/config'
import { useI18n } from '@/i18n'
import { digits, EASE, pad2 } from '@/lib/motion'
import { SectionHeading } from './Reveal'

interface Row {
  role: string
  name: string
  img: string
  href?: string
  ltr?: boolean
}

export function Credits() {
  const { t, isFa, lang } = useI18n()
  const sectionRef = useRef<HTMLElement>(null)
  const [hover, setHover] = useState<number | null>(null)
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const sx = useSpring(mx, { stiffness: 220, damping: 26 })
  const sy = useSpring(my, { stiffness: 220, damping: 26 })

  const onMove = (e: ReactPointerEvent<HTMLElement>) => {
    const r = sectionRef.current?.getBoundingClientRect()
    if (!r) return
    mx.set(e.clientX - r.left)
    my.set(e.clientY - r.top)
  }

  const rows: Row[] = [
    ...t.team.map((m) => ({ role: m.role, name: m.name, img: IMG[m.img] })),
    { role: t.credits.instagram, name: `@${SITE.instagram.handle}`, img: IMG.poster, href: SITE.instagram.profileUrl, ltr: true },
  ]

  return (
    <section id="credits" ref={sectionRef} onPointerMove={onMove} className="relative py-24 md:py-36">
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        <SectionHeading index={t.credits.index} label={t.credits.label} title={t.credits.title} />

        <div className="mt-16 border-b border-white/10 md:mt-24">
          {rows.map((r, i) => {
            const inner: ReactNode = (
              <>
                <span className="absolute inset-0 origin-bottom scale-y-0 bg-linear-to-r from-crimson/55 via-crimson/20 to-transparent transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-y-100 rtl:bg-linear-to-l" />
                <span className="relative col-span-2 font-display text-sm text-gold md:col-span-1">{digits(pad2(i + 1), isFa)}</span>
                <span className="relative col-span-10 text-[11px] text-ivory/50 md:col-span-4 ltr:uppercase ltr:tracking-[0.28em]">{r.role}</span>
                <span
                  dir={r.ltr ? 'ltr' : undefined}
                  className="relative col-span-10 font-display text-[clamp(1.8rem,4.4vw,4rem)] leading-[1.15] text-ivory transition-transform duration-700 group-hover:translate-x-3 md:col-span-6 rtl:text-right rtl:font-bold rtl:group-hover:-translate-x-3"
                >
                  {r.name}
                </span>
                <span className="relative col-span-2 flex justify-end md:col-span-1">
                  <ArrowUpRight className="h-6 w-6 text-ivory/35 transition-all duration-500 group-hover:rotate-45 group-hover:text-gold rtl:-scale-x-100" />
                </span>
              </>
            )
            const common = {
              onMouseEnter: () => setHover(i),
              onMouseLeave: () => setHover(null),
              className: 'group relative grid grid-cols-12 items-center gap-y-3 overflow-hidden border-t border-white/10 px-2 py-8 md:py-10',
            }
            return (
              <motion.div
                key={`${lang}-${i}`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-8% 0px' }}
                transition={{ duration: 0.9, delay: i * 0.08, ease: EASE }}
              >
                {r.href ? (
                  <a href={r.href} target="_blank" rel="noreferrer" {...common}>
                    {inner}
                  </a>
                ) : (
                  <div {...common}>{inner}</div>
                )}
              </motion.div>
            )
          })}
        </div>
      </div>

      {/* floating image preview */}
      <motion.div className="pointer-events-none absolute left-0 top-0 z-20 hidden md:block" style={{ x: sx, y: sy }}>
        <AnimatePresence>
          {hover !== null && (
            <motion.div
              key={hover}
              className="absolute left-0 top-0 h-64 w-48 -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-2xl border border-white/15 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.9)]"
              initial={{ opacity: 0, scale: 0.75, rotate: -8 }}
              animate={{ opacity: 1, scale: 1, rotate: -3 }}
              exit={{ opacity: 0, scale: 0.9, rotate: 4 }}
              transition={{ duration: 0.45, ease: EASE }}
            >
              <img src={rows[hover]?.img} alt="" className="h-full w-full object-cover" />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </section>
  )
}
