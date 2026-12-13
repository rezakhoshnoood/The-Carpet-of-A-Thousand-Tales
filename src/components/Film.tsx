import { motion } from 'framer-motion'
import { ArrowUpRight, AudioLines, Clock, Headphones, RectangleVertical, Smartphone } from 'lucide-react'
import { useRef, useState } from 'react'
import { IMG, SITE } from '@/config'
import { useI18n } from '@/i18n'
import { digits, EASE, formatTime } from '@/lib/motion'
import { cn } from '@/utils/cn'
import { InstagramEmbed } from './InstagramEmbed'
import { PhoneFrame } from './PhoneFrame'
import { FadeIn, SectionHeading } from './Reveal'
import { VideoPlayer } from './VideoPlayer'
import { BehanceMark, InstagramIcon, Rosette } from './ornaments'

type Mode = 'site' | 'instagram'

export function Film() {
  const { t, isFa } = useI18n()
  const ambientRef = useRef<HTMLCanvasElement>(null)
  const [status, setStatus] = useState<'checking' | 'ok' | 'error'>(SITE.videoSrc ? 'checking' : 'error')
  const [mode, setMode] = useState<Mode>('site')
  const [duration, setDuration] = useState<number | null>(null)
  const showInstagram = status === 'error' || mode === 'instagram'

  const meta = [
    { label: t.film.meta.format, value: t.film.meta.formatValue, Icon: RectangleVertical },
    ...(duration ? [{ label: t.film.meta.duration, value: digits(formatTime(duration), isFa), Icon: Clock }] : []),
    { label: t.film.meta.sound, value: t.film.meta.soundValue, Icon: AudioLines },
    { label: t.film.meta.platform, value: t.film.meta.platformValue, Icon: Smartphone },
  ]

  return (
    <section id="film" className="relative overflow-hidden py-24 md:py-36">
      {/* backdrop */}
      <div className="pointer-events-none absolute inset-0">
        <img
          src={IMG.medallion}
          alt=""
          className="mask-radial absolute left-1/2 top-1/2 w-[1300px] max-w-none -translate-x-1/2 -translate-y-1/2 opacity-[0.12]"
        />
        <div className="absolute left-1/2 top-1/2 w-[min(1000px,140vw)] -translate-x-1/2 -translate-y-1/2">
          <Rosette className="h-full w-full animate-spin-slow text-gold/10" />
        </div>
        <div
          className="absolute left-1/2 top-0 h-[75%] w-[70%] -translate-x-1/2"
          style={{ background: 'radial-gradient(50% 60% at 50% 0%, rgba(241,215,156,0.14), transparent 70%)' }}
        />
        <div className="absolute inset-x-0 top-0 h-40 bg-linear-to-b from-ink to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-linear-to-t from-ink to-transparent" />
      </div>

      <div className="relative mx-auto grid max-w-[1440px] items-center gap-16 px-5 md:px-10 lg:grid-cols-12 lg:gap-8">
        {/* left: heading */}
        <div className="lg:col-span-4">
          <SectionHeading index={t.film.index} label={t.film.label} title={t.film.title} titleClassName="text-[clamp(2.4rem,5vw,4.6rem)]" />
          <FadeIn delay={0.1}>
            <p className="mt-7 max-w-md text-[15px] leading-relaxed text-ivory/65 rtl:leading-8">{t.film.desc}</p>
          </FadeIn>
          <FadeIn delay={0.2}>
            <div className="mt-8 inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2.5 text-xs text-ivory/70">
              <Headphones className="h-4 w-4 text-gold" />
              {t.film.headphones}
            </div>
          </FadeIn>
        </div>

        {/* center: phone player */}
        <div className="flex flex-col items-center lg:col-span-4">
          <div className="mb-9 flex h-11 items-center">
            {status === 'ok' ? (
              <div dir="ltr" className="relative inline-flex rounded-full border border-white/10 bg-white/[0.05] p-1 backdrop-blur-md">
                {(['site', 'instagram'] as Mode[]).map((m) => (
                  <button
                    key={m}
                    onClick={() => setMode(m)}
                    className={cn(
                      'relative flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium transition-colors',
                      mode === m ? 'text-ink' : 'text-ivory/70 hover:text-ivory',
                    )}
                  >
                    {mode === m && (
                      <motion.span layoutId="film-mode" className="absolute inset-0 rounded-full bg-gold" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />
                    )}
                    <span className={cn('relative', m === 'site' && isFa && 'font-fa')}>
                      {m === 'site' ? t.film.modeSite : t.film.modeInstagram}
                    </span>
                  </button>
                ))}
              </div>
            ) : status === 'error' ? (
              <div className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.05] px-4 py-2.5 text-xs text-ivory/70">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#ee2a7b]/70" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[#ee2a7b]" />
                </span>
                {t.film.fromInstagram}
              </div>
            ) : null}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 80, rotateX: 14 }}
            whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
            viewport={{ once: true, margin: '-10% 0px' }}
            transition={{ duration: 1.4, ease: EASE }}
            style={{ perspective: 1200 }}
            className="relative isolate"
          >
            {/* ambient glow */}
            <div className="pointer-events-none absolute -inset-14 -z-10 opacity-75 blur-[70px] saturate-150">
              <img src={IMG.poster} alt="" className="absolute inset-0 h-full w-full object-cover" />
              <canvas
                ref={ambientRef}
                width={36}
                height={64}
                className={cn('absolute inset-0 h-full w-full transition-opacity duration-700', showInstagram ? 'opacity-0' : 'opacity-100')}
              />
            </div>

            <PhoneFrame className="w-[min(80vw,330px)] md:w-[340px] xl:w-[360px]" statusLight={!showInstagram}>
              {showInstagram ? (
                <div className="absolute inset-0 flex flex-col bg-white">
                  <div className="h-[12.5cqw] shrink-0" />
                  <div data-lenis-prevent className="no-scrollbar relative flex-1 overflow-y-auto overscroll-contain">
                    <InstagramEmbed url={SITE.instagram.embedUrl} />
                  </div>
                </div>
              ) : (
                <VideoPlayer
                  src={SITE.videoSrc}
                  poster={SITE.videoPoster}
                  ambientRef={ambientRef}
                  onStatus={(s) => setStatus(s)}
                  onDuration={(d) => setDuration(d)}
                />
              )}
            </PhoneFrame>
            <div className="pointer-events-none absolute -bottom-10 left-1/2 h-10 w-[85%] -translate-x-1/2 rounded-[50%] bg-black/80 blur-2xl" />
          </motion.div>

          {showInstagram && <p className="mt-10 text-[11px] text-ivory/45 ltr:uppercase ltr:tracking-[0.3em]">↕ {t.film.scrollHint}</p>}
        </div>

        {/* right: meta + team + CTA */}
        <div className="lg:col-span-4">
          <FadeIn>
            <dl className="divide-y divide-white/10 border-y border-white/10">
              {meta.map(({ label, value, Icon }) => (
                <div key={label} className="flex items-center justify-between gap-6 py-4">
                  <dt className="flex items-center gap-3 text-xs text-ivory/50 ltr:uppercase ltr:tracking-[0.22em]">
                    <Icon className="h-4 w-4 text-gold" strokeWidth={1.5} />
                    {label}
                  </dt>
                  <dd className="text-end font-display text-lg text-ivory rtl:text-base rtl:font-semibold">{value}</dd>
                </div>
              ))}
            </dl>
          </FadeIn>

          <FadeIn delay={0.1}>
            <div className="mt-10">
              <div className="text-[11px] text-gold ltr:uppercase ltr:tracking-[0.3em]">{t.film.team}</div>
              <ul className="mt-4 space-y-3">
                {t.team.map((m) => (
                  <li key={m.role} className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <span className="text-xs text-ivory/50">{m.role}</span>
                    <span className="text-sm font-medium text-ivory">{m.name}</span>
                  </li>
                ))}
              </ul>
            </div>
          </FadeIn>

          <FadeIn delay={0.2}>
            <div className="mt-10 flex flex-wrap gap-3">
              <a
                href={SITE.instagram.reelUrl}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-2.5 rounded-full bg-linear-to-r from-[#f9ce34] via-[#ee2a7b] to-[#6228d7] px-5 py-3 text-sm font-semibold text-white shadow-[0_14px_40px_-14px_rgba(238,42,123,0.7)] transition-transform hover:scale-[1.03]"
              >
                <InstagramIcon className="h-4 w-4" />
                {t.film.openInstagram}
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 rtl:-scale-x-100" />
              </a>
              {SITE.behanceUrl && (
                <a
                  href={SITE.behanceUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.05] px-5 py-3 text-sm text-ivory transition hover:border-[#1769ff] hover:bg-[#1769ff]"
                >
                  <BehanceMark className="text-sm" />
                  {t.film.viewBehance}
                </a>
              )}
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  )
}
