import { useInView } from 'framer-motion'
import { ArrowUp, ArrowUpRight, Play } from 'lucide-react'
import { useRef } from 'react'
import { SITE } from '@/config'
import { useI18n } from '@/i18n'
import { digits } from '@/lib/motion'
import { useSmooth } from '@/lib/smooth'
import { CalligraphyLogo } from './Calligraphy'
import { FadeIn, RevealWords } from './Reveal'
import { BehanceMark, CarpetBorder, InstagramIcon } from './ornaments'

function BehanceCta() {
  const { t } = useI18n()
  return (
    <section className="relative mx-auto mb-24 max-w-[1440px] px-5 md:px-10">
      <FadeIn>
        <a
          href={SITE.behanceUrl}
          target="_blank"
          rel="noreferrer"
          className="group relative flex flex-col items-start justify-between gap-8 overflow-hidden rounded-[28px] border border-white/10 bg-ink-2 p-8 transition-colors duration-500 hover:border-[#1769ff]/60 md:flex-row md:items-center md:p-12"
        >
          <span className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_120%_at_100%_50%,rgba(23,105,255,0.22),transparent)] opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
          <div className="relative flex items-center gap-6">
            <span className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-[#1769ff] text-2xl text-white">
              <BehanceMark />
            </span>
            <div>
              <h3 className="font-display text-3xl text-ivory md:text-4xl rtl:font-bold">{t.behance.title}</h3>
              <p className="mt-2 text-sm text-ivory/60">{t.behance.desc}</p>
            </div>
          </div>
          <span className="relative inline-flex items-center gap-2 rounded-full bg-ivory px-6 py-3 text-sm font-semibold text-ink transition group-hover:bg-[#1769ff] group-hover:text-white">
            {t.behance.cta}
            <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" />
          </span>
        </a>
      </FadeIn>
    </section>
  )
}

export function Footer() {
  const { t, isFa, lang } = useI18n()
  const { scrollTo } = useSmooth()
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-15% 0px' })
  const year = new Date().getFullYear()

  return (
    <footer className="relative overflow-hidden">
      {SITE.behanceUrl && <BehanceCta />}
      <CarpetBorder />
      <div className="relative">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_60%_at_50%_0%,rgba(143,29,29,0.28),transparent)]" />
        <div ref={ref} className="relative mx-auto max-w-[1440px] px-5 pb-14 pt-24 text-center md:px-10 md:pt-32">
          <div className="mx-auto w-full max-w-[500px]">
            <CalligraphyLogo play={inView} />
          </div>
          <p className="font-en text-[11px] uppercase tracking-[0.45em] text-ivory/50">The Carpet of a Thousand Tales</p>
          <h2
            key={lang}
            className="mx-auto mt-14 max-w-4xl font-display text-[clamp(2.2rem,6vw,5.4rem)] leading-[1.05] text-ivory rtl:font-extrabold rtl:leading-[1.4]"
          >
            <RevealWords text={t.footer.big} />
          </h2>
          <p className="mt-6 text-ivory/60">{t.footer.sub}</p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <a
              href={SITE.instagram.profileUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2.5 rounded-full bg-gold px-6 py-3.5 text-sm font-semibold text-ink shadow-[0_14px_40px_-14px_rgba(212,162,76,0.8)] transition-transform hover:scale-[1.03]"
            >
              <InstagramIcon className="h-4 w-4" />
              {t.footer.follow}
            </a>
            <a
              href={SITE.instagram.reelUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.05] px-6 py-3.5 text-sm text-ivory transition hover:border-gold/50 hover:bg-white/10"
            >
              <Play className="h-3.5 w-3.5 fill-current" />
              {t.footer.watchReel}
            </a>
          </div>
        </div>

        <div aria-hidden className="pointer-events-none select-none overflow-hidden">
          <div className="text-outline whitespace-nowrap text-center font-en-display text-[17vw] italic leading-[0.85] opacity-60">
            Thousand Tales
          </div>
        </div>

        <div className="relative border-t border-white/10">
          <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-4 px-5 py-7 text-xs text-ivory/45 md:flex-row md:px-10">
            <span>
              © {digits(year, isFa)} {t.common.brand}. {t.footer.rights}
            </span>
            <span className="hidden lg:block">{t.footer.madeWith}</span>
            <div className="flex items-center gap-5">
              {SITE.showBehanceKitLink && (
                <a href="#behance-kit" className="inline-flex items-center gap-1.5 transition-colors hover:text-gold">
                  <BehanceMark className="text-[11px]" />
                  {t.footer.kit}
                </a>
              )}
              <button onClick={() => scrollTo(0)} className="inline-flex items-center gap-1.5 transition-colors hover:text-gold">
                {t.footer.backTop}
                <ArrowUp className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
