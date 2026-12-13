import { motion, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion'
import { ArrowUpRight, Play } from 'lucide-react'
import { useMemo, useRef, type PointerEvent as ReactPointerEvent, type ReactNode } from 'react'
import { IMG, SITE } from '@/config'
import { useI18n } from '@/i18n'
import { EASE, EASE_IN_OUT } from '@/lib/motion'
import { useSmooth } from '@/lib/smooth'
import { useMediaQuery } from '@/lib/useMediaQuery'
import { cn } from '@/utils/cn'
import { CalligraphyLogo } from './Calligraphy'
import { HeroScreen } from './HeroScreen'
import { PhoneFrame } from './PhoneFrame'
import { InstagramIcon } from './ornaments'

const PANELS = [
  { src: IMG.prince, mobile: false, order: 2 },
  { src: IMG.lamp, mobile: true, order: 1 },
  { src: IMG.tree, mobile: true, order: 0 },
  { src: IMG.face, mobile: false, order: 0 },
  { src: IMG.horse, mobile: true, order: 1 },
  { src: IMG.shirley, mobile: true, order: 2 },
]

function MaskLine({ children, className, delay, ready }: { children: ReactNode; className?: string; delay: number; ready: boolean }) {
  return (
    <span className="block overflow-hidden py-[0.08em] -my-[0.08em]">
      <motion.span
        className={cn('block', className)}
        initial={{ y: '112%' }}
        animate={ready ? { y: '0%' } : undefined}
        transition={{ duration: 1.15, delay, ease: EASE }}
      >
        {children}
      </motion.span>
    </span>
  )
}

export function Hero({ ready }: { ready: boolean }) {
  const { t, isFa, lang } = useI18n()
  const { scrollTo } = useSmooth()
  const isDesktop = useMediaQuery('(min-width: 1024px)')
  const sectionRef = useRef<HTMLElement>(null)

  // mouse parallax
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const smx = useSpring(mx, { stiffness: 50, damping: 16, mass: 0.6 })
  const smy = useSpring(my, { stiffness: 50, damping: 16, mass: 0.6 })
  const panelsX = useTransform(smx, (v) => v * -28)
  const reflX = useTransform(smx, (v) => v * -18)
  const rotY = useTransform(smx, (v) => v * 16)
  const rotX = useTransform(smy, (v) => v * -10)

  // scroll parallax
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end start'] })
  const textY = useTransform(scrollYProgress, [0, 1], [0, -150])
  const fade = useTransform(scrollYProgress, [0, 0.65], [1, 0])
  const phoneY = useTransform(scrollYProgress, [0, 1], [0, 140])
  const backY = useTransform(scrollYProgress, [0, 1], [0, 90])

  const onMove = (e: ReactPointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse') return
    const r = e.currentTarget.getBoundingClientRect()
    mx.set((e.clientX - r.left) / r.width - 0.5)
    my.set((e.clientY - r.top) / r.height - 0.5)
  }

  const particles = useMemo(
    () =>
      Array.from({ length: 26 }, () => ({
        left: Math.random() * 100,
        bottom: Math.random() * 45,
        size: 1 + Math.random() * 2.4,
        dur: 9 + Math.random() * 10,
        delay: -Math.random() * 14,
      })),
    [],
  )

  const sideShade = `linear-gradient(${isFa ? 'to left' : 'to right'}, rgba(10,10,11,0.97) 0%, rgba(10,10,11,0.84) 25%, rgba(10,10,11,0.3) 50%, rgba(10,10,11,0) 64%)`
  const floorBg = `radial-gradient(46% 72% at ${isFa ? '38%' : '62%'} 0%, rgba(255,255,255,0.14), rgba(255,255,255,0.03) 45%, transparent 72%), linear-gradient(to bottom, #1a1a1c, #0e0e0f 55%, #0a0a0b)`

  return (
    <section id="top" ref={sectionRef} onPointerMove={onMove} className="relative isolate overflow-hidden">
      {/* ================= BACKDROP ================= */}
      <motion.div className="absolute inset-0 -z-10" style={{ y: backY }}>
        {/* carpet panels */}
        <motion.div
          className="absolute inset-x-[-32px] top-[64px] flex h-[600px] gap-[5px] lg:top-[10%] lg:h-[54%]"
          style={{ x: panelsX }}
        >
          {PANELS.map((p, i) => (
            <motion.div
              key={i}
              className={cn('relative flex-1 overflow-hidden bg-ink-3', !p.mobile && 'hidden md:block')}
              initial={{ clipPath: 'inset(100% 0% 0% 0%)' }}
              animate={ready ? { clipPath: 'inset(0% 0% 0% 0%)' } : undefined}
              transition={{ duration: 1.5, delay: 0.12 + p.order * 0.16 + i * 0.03, ease: EASE_IN_OUT }}
            >
              <img
                src={p.src}
                alt=""
                draggable={false}
                className="absolute inset-0 h-full w-full animate-kenburns object-cover"
                style={{ animationDelay: `${-i * 2.7}s`, animationDuration: `${15 + i * 2}s` }}
              />
              <div className="absolute inset-0 bg-linear-to-b from-black/40 via-black/5 to-black/60" />
            </motion.div>
          ))}
        </motion.div>

        {/* moving light sweep */}
        <div className="pointer-events-none absolute left-0 top-[64px] h-[600px] w-[28vw] animate-sweep bg-linear-to-r from-transparent via-white/[0.08] to-transparent lg:top-[10%] lg:h-[54%]" />

        {/* legibility shades */}
        <div className="absolute inset-0 hidden lg:block" style={{ background: sideShade }} />
        <div className="absolute inset-0 bg-linear-to-b from-ink/75 via-ink/55 to-ink lg:hidden" />
        <div className="absolute inset-x-0 top-0 h-40 bg-linear-to-b from-ink to-transparent" />

        {/* floor */}
        <div className="absolute inset-x-0 bottom-0 top-[664px] lg:top-[64%]" style={{ background: floorBg }} />
        <div className="absolute inset-x-0 top-[664px] h-px bg-linear-to-r from-transparent via-white/25 to-transparent lg:top-[64%]" />

        {/* reflection of the panels on the glossy floor */}
        <motion.div
          className="mask-fade-b pointer-events-none absolute inset-x-[-32px] top-[64%] hidden h-[20%] gap-[5px] opacity-[0.17] blur-[9px] lg:flex"
          style={{ x: reflX }}
        >
          {PANELS.map((p, i) => (
            <div key={i} className="relative flex-1 overflow-hidden">
              <img src={p.src} alt="" className="absolute inset-0 h-full w-full -scale-y-100 object-cover object-bottom" />
            </div>
          ))}
        </motion.div>

        {/* floating dust */}
        <div className="pointer-events-none absolute inset-0">
          {particles.map((p, i) => (
            <span
              key={i}
              className="absolute animate-rise rounded-full bg-gold-light"
              style={{
                left: `${p.left}%`,
                bottom: `${p.bottom}%`,
                width: p.size,
                height: p.size,
                animationDuration: `${p.dur}s`,
                animationDelay: `${p.delay}s`,
                boxShadow: '0 0 6px rgba(241,215,156,0.8)',
              }}
            />
          ))}
        </div>
      </motion.div>

      {/* ================= CONTENT ================= */}
      <div className="relative mx-auto grid max-w-[1440px] grid-cols-1 gap-y-12 px-5 pb-16 pt-28 md:px-10 lg:min-h-[max(100svh,760px)] lg:grid-cols-12 lg:grid-rows-[1fr_auto] lg:gap-x-8 lg:gap-y-6 lg:pb-0 lg:pt-28">
        {/* title + credits */}
        <motion.div style={isDesktop ? { y: textY, opacity: fade } : undefined} className="relative z-20 lg:col-span-5 lg:row-start-1 lg:self-end">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={ready ? { opacity: 1, y: 0 } : undefined}
            transition={{ delay: 0.5, duration: 0.9, ease: EASE }}
            className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-white/12 bg-white/[0.06] px-3.5 py-1.5 text-[11px] text-ivory/80 backdrop-blur-md ltr:uppercase ltr:tracking-[0.22em]"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold/70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-gold" />
            </span>
            {t.hero.eyebrow}
          </motion.div>

          <h1 key={lang} className="text-ivory">
            <MaskLine
              ready={ready}
              delay={0.62}
              className={
                isFa
                  ? 'font-fa text-[clamp(2.8rem,5.6vw,5rem)] font-black leading-[1.32]'
                  : 'font-en text-[clamp(2.3rem,4.2vw,4.1rem)] font-extrabold uppercase leading-[0.95] tracking-[-0.025em]'
              }
            >
              {t.hero.title1}
            </MaskLine>
            <MaskLine
              ready={ready}
              delay={0.76}
              className={
                isFa
                  ? 'text-gold-gradient font-fa text-[clamp(2.8rem,5.6vw,5rem)] font-black leading-[1.32]'
                  : 'text-gold-gradient whitespace-nowrap pe-[0.1em] font-en-display text-[clamp(2.7rem,5vw,4.9rem)] font-medium italic leading-[1]'
              }
            >
              {t.hero.title2}
            </MaskLine>
          </h1>
          {isFa && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={ready ? { opacity: 1 } : undefined}
              transition={{ delay: 1, duration: 1 }}
              dir="ltr"
              className="mt-2 text-right font-en text-[11px] uppercase tracking-[0.42em] text-ivory/50"
            >
              The Carpet of a Thousand Tales
            </motion.p>
          )}

          <motion.dl
            className="mt-7 grid max-w-md gap-3"
            initial="hidden"
            animate={ready ? 'show' : 'hidden'}
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.09, delayChildren: 0.95 } } }}
          >
            {t.team.map((m) => (
              <motion.div
                key={m.role}
                variants={{
                  hidden: { opacity: 0, x: isFa ? 22 : -22 },
                  show: { opacity: 1, x: 0, transition: { duration: 0.8, ease: EASE } },
                }}
                className="border-s border-gold/45 ps-4"
              >
                <dt className="text-[13px] font-semibold text-ivory">{m.role}</dt>
                <dd className="mt-0.5 text-[13px] text-ivory/60">{m.name}</dd>
              </motion.div>
            ))}
          </motion.dl>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={ready ? { opacity: 1, y: 0 } : undefined}
            transition={{ delay: 1.3, duration: 0.9, ease: EASE }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <button
              onClick={() => scrollTo('#film')}
              className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-gold py-2 pe-6 ps-2 text-sm font-semibold text-ink shadow-[0_14px_40px_-12px_rgba(212,162,76,0.75)] transition-transform duration-300 hover:scale-[1.03]"
            >
              <span className="pointer-events-none absolute inset-y-0 left-0 w-1/3 animate-shine bg-linear-to-r from-transparent via-white/55 to-transparent" />
              <span className="relative grid h-9 w-9 place-items-center rounded-full bg-ink text-gold transition-transform duration-500 group-hover:rotate-[360deg]">
                <Play className="h-3.5 w-3.5 translate-x-[1px] fill-current" />
              </span>
              <span className="relative">{t.hero.watch}</span>
            </button>
            <a
              href={SITE.instagram.reelUrl}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.05] px-5 py-3.5 text-sm text-ivory backdrop-blur-md transition hover:border-gold/50 hover:bg-white/10"
            >
              <InstagramIcon className="h-4 w-4" />
              {t.hero.instagram}
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 rtl:-scale-x-100" />
            </a>
          </motion.div>
        </motion.div>

        {/* phone */}
        <motion.div
          style={isDesktop ? { y: phoneY } : undefined}
          className="relative z-10 flex justify-center lg:col-span-4 lg:col-start-7 lg:row-span-2 lg:row-start-1 lg:self-center lg:pb-8"
        >
          <motion.div
            initial={{ opacity: 0, y: 160, scale: 0.9 }}
            animate={ready ? { opacity: 1, y: 0, scale: 1 } : undefined}
            transition={{ duration: 1.8, delay: 0.3, ease: EASE }}
            style={{ perspective: 1400 }}
            className="relative"
          >
            <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[75%] w-[170%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(212,162,76,0.2),transparent)] blur-2xl" />
            <motion.div style={{ rotateY: rotY, rotateX: rotX }}>
              <div className="animate-float">
                <PhoneFrame className="w-[min(68vw,280px)] lg:w-[calc(min(70vh,680px)*0.4615)]">
                  <HeroScreen active={ready} />
                </PhoneFrame>
              </div>
            </motion.div>
            <div className="pointer-events-none absolute -bottom-12 left-1/2 h-12 w-[92%] -translate-x-1/2 rounded-[50%] bg-black/85 blur-2xl" />
          </motion.div>
        </motion.div>

        {/* calligraphy card */}
        <motion.div style={isDesktop ? { opacity: fade } : undefined} className="relative z-20 lg:col-span-5 lg:row-start-2 lg:pb-8">
          <motion.div
            initial={{ y: 60, clipPath: 'inset(0% 0% 100% 0% round 26px)' }}
            animate={ready ? { y: 0, clipPath: 'inset(0% 0% 0% 0% round 26px)' } : undefined}
            transition={{ duration: 1.3, delay: 0.85, ease: EASE }}
            className="relative w-full max-w-[420px] overflow-hidden rounded-[26px] border border-white/15 bg-[#232326]/60 p-2 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.9)] backdrop-blur-xl"
          >
            <img src={IMG.floral} alt="" className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-[0.12]" />
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_80%_at_20%_0%,rgba(255,255,255,0.14),transparent_60%)]" />
            <CalligraphyLogo play={ready} delay={1.15} />
          </motion.div>
        </motion.div>
      </div>

      {/* scroll hint */}
      <motion.button
        onClick={() => scrollTo('#story')}
        initial={{ opacity: 0 }}
        animate={ready ? { opacity: 1 } : undefined}
        transition={{ delay: 2.1, duration: 1 }}
        className="absolute bottom-8 end-10 z-20 hidden items-center gap-3 text-[11px] text-ivory/60 transition hover:text-ivory lg:flex ltr:uppercase ltr:tracking-[0.3em]"
      >
        <span className="relative flex h-10 w-6 justify-center rounded-full border border-white/30">
          <span className="mt-2 h-2 w-[3px] animate-bob rounded-full bg-gold" />
        </span>
        {t.hero.scroll}
      </motion.button>
    </section>
  )
}
