import { motion, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion'
import { ArrowRight, Play } from 'lucide-react'
import { useLayoutEffect, useRef, useState } from 'react'
import { IMG } from '@/config'
import { useI18n } from '@/i18n'
import { digits, EASE, pad2 } from '@/lib/motion'
import { useSmooth } from '@/lib/smooth'
import { ArchOutline, EightStar } from './ornaments'

/** Pinned section: vertical scroll drives a horizontal gallery of the five motifs */
export function Motifs() {
  const { t, isFa, lang } = useI18n()
  const { scrollTo } = useSmooth()
  const sectionRef = useRef<HTMLElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const [height, setHeight] = useState<number | undefined>(undefined)
  const dist = useMotionValue(0)
  const dir = useMotionValue(isFa ? 1 : -1)

  useLayoutEffect(() => {
    dir.set(isFa ? 1 : -1)
    const measure = () => {
      const track = trackRef.current
      if (!track) return
      const d = Math.max(0, track.scrollWidth - window.innerWidth)
      dist.set(d)
      setHeight(d + window.innerHeight)
    }
    measure()
    const ro = new ResizeObserver(measure)
    if (trackRef.current) ro.observe(trackRef.current)
    window.addEventListener('resize', measure)
    return () => {
      ro.disconnect()
      window.removeEventListener('resize', measure)
    }
  }, [isFa, lang, dist, dir])

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end end'] })
  const x = useTransform(() => scrollYProgress.get() * dist.get() * dir.get())
  const bgX = useTransform(() => scrollYProgress.get() * dist.get() * dir.get() * 0.35)
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })

  const items = t.motifs.items

  return (
    <section id="motifs" ref={sectionRef} className="relative" style={{ height: height ?? '420vh' }}>
      <div className="sticky top-0 flex h-[100svh] flex-col justify-center overflow-hidden">
        {/* background word */}
        <motion.div
          aria-hidden
          style={{ x: bgX }}
          className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 select-none whitespace-nowrap text-center"
        >
          <span className="text-outline font-en-display text-[24vw] italic leading-none opacity-50">Thousand Tales</span>
        </motion.div>
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_50%_at_50%_50%,rgba(143,29,29,0.16),transparent)]" />

        <motion.div ref={trackRef} style={{ x }} className="relative flex w-max items-center gap-8 px-5 md:gap-14 md:px-10">
          {/* intro card */}
          <div className="flex w-[86vw] shrink-0 flex-col justify-center sm:w-[480px] lg:w-[560px]">
            <div className="flex items-center gap-3 text-[11px] font-medium text-gold ltr:uppercase ltr:tracking-[0.35em]">
              <span className="font-display text-sm ltr:tracking-normal">{t.motifs.index}</span>
              <span className="h-px w-12 bg-gold/60" />
              <span>{t.motifs.label}</span>
            </div>
            <h2 className="mt-6 font-display text-[clamp(2.6rem,5.4vw,5rem)] font-medium leading-[1.02] text-ivory rtl:font-extrabold rtl:leading-[1.3]">
              {t.motifs.title}
            </h2>
            <p className="mt-6 max-w-md text-[15px] leading-relaxed text-ivory/60 rtl:leading-8">{t.motifs.intro}</p>
            <div className="mt-10 flex items-center gap-3 text-xs text-ivory/50 ltr:uppercase ltr:tracking-[0.3em]">
              {t.motifs.scroll}
              <motion.span animate={{ x: isFa ? [0, -8, 0] : [0, 8, 0] }} transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}>
                <ArrowRight className="h-4 w-4 text-gold rtl:-scale-x-100" />
              </motion.span>
            </div>
          </div>

          {items.map((item, i) => {
            const num = digits(pad2(i + 1), isFa)
            return (
              <article key={`${lang}-${item.img}`} className="group relative flex w-[74vw] shrink-0 flex-col sm:w-[340px] lg:w-[370px]">
                <div className="relative h-[52svh] max-h-[560px] min-h-[320px]">
                  <div className="arch-mask absolute inset-0 overflow-hidden bg-ink-3">
                    <img
                      src={IMG[item.img]}
                      alt={item.title}
                      draggable={false}
                      className="h-full w-full scale-[1.04] object-cover transition-transform duration-[1600ms] ease-out group-hover:scale-[1.14]"
                    />
                    <div className="absolute inset-0 bg-linear-to-t from-black/85 via-black/10 to-transparent" />
                    <div className="absolute inset-0 bg-[radial-gradient(60%_40%_at_50%_30%,rgba(212,162,76,0.28),transparent)] opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
                  </div>
                  <ArchOutline className="pointer-events-none absolute -left-2.5 -top-2.5 h-[calc(100%+20px)] w-[calc(100%+20px)] text-gold/45 transition-colors duration-500 group-hover:text-gold" />
                  <div className="absolute inset-x-5 bottom-5 flex items-end justify-between">
                    <span className="font-display text-6xl italic leading-none text-ivory/90 rtl:not-italic rtl:font-light">{num}</span>
                    <EightStar className="h-6 w-6 text-gold transition-transform duration-1000 group-hover:rotate-180" />
                  </div>
                </div>
                <div className="mt-7 px-1">
                  <div className="text-[11px] text-gold/85 ltr:uppercase ltr:tracking-[0.3em]">
                    {t.motifs.chapter} {num}
                  </div>
                  <h3 className="mt-2 font-display text-3xl text-ivory md:text-[2.15rem] rtl:font-bold rtl:text-2xl md:rtl:text-[1.7rem]">
                    {item.title}
                  </h3>
                  <p className="mt-3 max-w-[34ch] text-sm leading-relaxed text-ivory/60 rtl:leading-7">{item.desc}</p>
                </div>
              </article>
            )
          })}

          {/* end card */}
          <div className="flex w-[80vw] shrink-0 flex-col items-start justify-center sm:w-[420px]">
            <EightStar outline className="h-10 w-10 text-gold" />
            <h3 className="mt-6 font-display text-[clamp(2.2rem,4vw,3.6rem)] leading-[1.05] text-ivory rtl:font-extrabold rtl:leading-[1.35]">
              {t.motifs.endTitle}
            </h3>
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              transition={{ ease: EASE }}
              onClick={() => scrollTo('#film')}
              className="mt-8 inline-flex items-center gap-3 rounded-full bg-gold py-2 pe-6 ps-2 text-sm font-semibold text-ink"
            >
              <span className="grid h-9 w-9 place-items-center rounded-full bg-ink text-gold">
                <Play className="h-3.5 w-3.5 fill-current" />
              </span>
              {t.motifs.endCta}
            </motion.button>
          </div>
        </motion.div>

        {/* progress */}
        <div className="absolute inset-x-5 bottom-7 flex items-center gap-4 md:inset-x-10 md:bottom-9">
          <span className="font-display text-sm text-ivory/60">{digits('01', isFa)}</span>
          <div className="relative h-px flex-1 overflow-hidden bg-white/10">
            <motion.div className="absolute inset-0 bg-gold" style={{ scaleX: progress, transformOrigin: isFa ? '100% 50%' : '0% 50%' }} />
          </div>
          <span className="font-display text-sm text-ivory/60">{digits(pad2(items.length), isFa)}</span>
        </div>
      </div>
    </section>
  )
}
