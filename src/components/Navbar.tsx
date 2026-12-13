import { AnimatePresence, motion } from 'framer-motion'
import { Menu, Play, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { SITE } from '@/config'
import { useI18n, type Lang } from '@/i18n'
import { EASE, EASE_IN_OUT } from '@/lib/motion'
import { useSmooth } from '@/lib/smooth'
import { cn } from '@/utils/cn'
import { InstagramIcon, PlayCircleMark } from './ornaments'

const SECTIONS = ['story', 'motifs', 'film', 'credits'] as const

export function LangToggle({ className }: { className?: string }) {
  const { lang, switchLang } = useI18n()
  const langs: Lang[] = ['en', 'fa']
  return (
    <div dir="ltr" className={cn('relative flex rounded-full border border-white/12 bg-black/35 p-1 backdrop-blur-xl', className)}>
      {langs.map((l) => (
        <button
          key={l}
          onClick={() => switchLang(l)}
          aria-pressed={lang === l}
          className={cn(
            'relative z-10 h-8 min-w-11 rounded-full px-3 text-xs font-semibold transition-colors duration-300',
            lang === l ? 'text-ink' : 'text-ivory/70 hover:text-ivory',
          )}
        >
          {lang === l && (
            <motion.span
              layoutId="lang-pill"
              className="absolute inset-0 -z-10 rounded-full bg-ivory"
              transition={{ type: 'spring', stiffness: 420, damping: 34 }}
            />
          )}
          <span className={l === 'fa' ? 'font-fa text-[14px] leading-none' : 'font-en'}>{l === 'en' ? 'EN' : 'فا'}</span>
        </button>
      ))}
    </div>
  )
}

export function Navbar({ ready }: { ready: boolean }) {
  const { t } = useI18n()
  const { scrollTo, lenis } = useSmooth()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState<string>('')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    const timer = window.setTimeout(() => {
      SECTIONS.forEach((id) => {
        const el = document.getElementById(id)
        if (el) io.observe(el)
      })
    }, 300)
    return () => {
      window.clearTimeout(timer)
      io.disconnect()
    }
  }, [])

  useEffect(() => {
    if (!lenis) return
    if (open) lenis.stop()
    else lenis.start()
  }, [open, lenis])

  const labels: Record<(typeof SECTIONS)[number], string> = {
    story: t.nav.story,
    motifs: t.nav.motifs,
    film: t.nav.film,
    credits: t.nav.credits,
  }

  const go = (id: string) => {
    setOpen(false)
    window.setTimeout(() => scrollTo(`#${id}`), open ? 350 : 0)
  }

  return (
    <>
      <motion.header
        initial={{ y: -40, opacity: 0 }}
        animate={ready ? { y: 0, opacity: 1 } : undefined}
        transition={{ duration: 1, delay: 0.4, ease: EASE }}
        className="fixed inset-x-0 top-0 z-[70]"
      >
        <div
          className={cn(
            'absolute inset-0 border-b transition-all duration-500',
            scrolled ? 'border-white/[0.06] bg-ink/70 backdrop-blur-xl' : 'border-transparent bg-transparent',
          )}
        />
        <div
          className={cn(
            'relative mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-5 transition-all duration-500 md:px-10',
            scrolled ? 'py-3' : 'py-5 md:py-6',
          )}
        >
          <a href={SITE.instagram.profileUrl} target="_blank" rel="noreferrer" className="group flex items-center gap-3" dir="ltr">
            <PlayCircleMark className="h-9 w-9 text-ivory transition-transform duration-700 group-hover:rotate-[360deg] md:h-10 md:w-10" />
            <span className="leading-tight">
              <span className="block font-en text-[13px] font-semibold text-ivory">Instagram</span>
              <span className="block font-en text-[12px] text-ivory/60 transition-colors group-hover:text-gold">{SITE.instagram.handle}</span>
            </span>
          </a>

          <nav className="hidden items-center gap-1 rounded-full border border-white/10 bg-black/30 p-1 backdrop-blur-xl md:flex">
            {SECTIONS.map((id) => (
              <button
                key={id}
                onClick={() => go(id)}
                className={cn(
                  'relative rounded-full px-4 py-2 text-[13px] transition-colors duration-300',
                  active === id ? 'text-ink' : 'text-ivory/70 hover:text-ivory',
                )}
              >
                {active === id && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-full bg-gold"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
                <span className="relative">{labels[id]}</span>
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <LangToggle />
            <button
              onClick={() => go('film')}
              className="hidden items-center gap-2 rounded-full bg-ivory px-4 py-2.5 text-[13px] font-semibold text-ink transition hover:bg-gold lg:flex"
            >
              <Play className="h-3.5 w-3.5 fill-current" />
              {t.nav.watch}
            </button>
            <button
              onClick={() => setOpen(true)}
              aria-label={t.nav.menu}
              className="grid h-10 w-10 place-items-center rounded-full border border-white/12 bg-black/35 text-ivory backdrop-blur-xl md:hidden"
            >
              <Menu className="h-4.5 w-4.5" />
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[110] flex flex-col bg-ink/95 backdrop-blur-2xl md:hidden"
            initial={{ clipPath: 'circle(0% at 90% 5%)' }}
            animate={{ clipPath: 'circle(150% at 90% 5%)' }}
            exit={{ clipPath: 'circle(0% at 90% 5%)' }}
            transition={{ duration: 0.7, ease: EASE_IN_OUT }}
          >
            <div className="flex items-center justify-between px-5 py-5">
              <LangToggle />
              <button
                onClick={() => setOpen(false)}
                aria-label={t.nav.close}
                className="grid h-10 w-10 place-items-center rounded-full border border-white/15 text-ivory"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <nav className="flex flex-1 flex-col justify-center gap-2 px-8">
              {SECTIONS.map((id, i) => (
                <motion.button
                  key={id}
                  onClick={() => go(id)}
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + i * 0.07, duration: 0.7, ease: EASE }}
                  className="flex items-baseline gap-4 py-2 text-start font-display text-5xl text-ivory rtl:font-bold"
                >
                  <span className="font-en text-xs text-gold">0{i + 1}</span>
                  {labels[id]}
                </motion.button>
              ))}
            </nav>
            <div className="px-8 pb-10">
              <a
                href={SITE.instagram.profileUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-sm text-ivory/70"
                dir="ltr"
              >
                <InstagramIcon className="h-4 w-4" /> @{SITE.instagram.handle}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
