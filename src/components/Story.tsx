import { motion, useScroll, useTransform } from 'framer-motion'
import { Clapperboard, Landmark, RectangleVertical, Smartphone } from 'lucide-react'
import { useRef } from 'react'
import { IMG } from '@/config'
import { useI18n } from '@/i18n'
import { EASE, EASE_IN_OUT } from '@/lib/motion'
import { FadeIn, ScrollRevealText, SectionHeading } from './Reveal'
import { EightStar } from './ornaments'

const SPEC_ICONS = [RectangleVertical, Clapperboard, Landmark, Smartphone]

export function Story() {
  const { t, isFa, lang } = useI18n()
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const imgY = useTransform(scrollYProgress, [0, 1], ['-1%', '1%'])
  const smallY = useTransform(scrollYProgress, [0, 1], [80, -80])
  const floralY = useTransform(scrollYProgress, [0, 1], [-60, 60])

  const quote = isFa ? `«${t.story.quote}»` : `“${t.story.quote}”`

  return (
    <section id="story" ref={ref} className="relative overflow-hidden py-24 md:py-36">
      <motion.img
        src={IMG.floral}
        alt=""
        style={{ y: floralY }}
        className="mask-radial pointer-events-none absolute -end-[18vw] top-0 w-[75vw] max-w-[950px] opacity-[0.13]"
      />

      <div className="relative mx-auto max-w-[1440px] px-5 md:px-10">
        <SectionHeading index={t.story.index} label={t.story.label} title={t.story.title} />

        <div className="mt-14 grid gap-16 lg:mt-20 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <ScrollRevealText
              key={lang}
              text={t.story.statement}
              className="font-display text-[clamp(1.65rem,3vw,2.85rem)] leading-[1.28] text-ivory rtl:text-[clamp(1.4rem,2.5vw,2.3rem)] rtl:font-semibold rtl:leading-[1.75]"
            />

            <div className="mt-14 grid gap-8 md:grid-cols-2">
              <FadeIn>
                <p className="text-[15px] leading-relaxed text-ivory/65 rtl:leading-8">{t.story.p1}</p>
              </FadeIn>
              <FadeIn delay={0.12}>
                <p className="text-[15px] leading-relaxed text-ivory/65 rtl:leading-8">{t.story.p2}</p>
              </FadeIn>
            </div>

            <FadeIn delay={0.1}>
              <blockquote className="relative mt-14 border-s-2 border-gold ps-6 md:ps-8">
                <EightStar className="absolute -start-[9px] -top-2 h-4 w-4 text-gold" />
                <p className="font-display text-2xl italic leading-snug text-gold-light md:text-[2rem] rtl:not-italic rtl:leading-[1.7]">
                  {quote}
                </p>
              </blockquote>
            </FadeIn>
          </div>

          <div className="lg:col-span-5">
            <figure className="relative mx-auto w-full max-w-[440px] lg:ms-auto lg:me-0">
              <motion.div
                initial={{ clipPath: 'inset(100% 0% 0% 0%)' }}
                whileInView={{ clipPath: 'inset(0% 0% 0% 0%)' }}
                viewport={{ once: true, margin: '-15% 0px' }}
                transition={{ duration: 1.5, ease: EASE_IN_OUT }}
                className="relative aspect-[9/16] overflow-hidden bg-ink-3"
              >
                <motion.img
                  src={IMG.carpet}
                  alt={t.story.imageCaption}
                  style={{ y: imgY, scale: 1.02 }}
                  className="absolute inset-0 h-full w-full object-contain"
                />
              </motion.div>
              <figcaption className="mt-5 text-center font-display text-lg italic text-ivory/75 rtl:not-italic">
                {t.story.imageCaption}
              </figcaption>

              <motion.div
                style={{ y: smallY }}
                className="absolute -bottom-12 -start-6 w-32 overflow-hidden rounded-2xl border border-white/15 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.9)] md:-start-14 md:w-40"
              >
                <img src={IMG.shirley} alt="" className="aspect-[3/4] w-full object-cover" />
                <div className="absolute inset-0 bg-linear-to-t from-black/60 to-transparent" />
                <span className="absolute bottom-2 start-3 end-2 text-[10px] text-gold-light ltr:uppercase ltr:tracking-[0.2em]">
                  {t.motifs.items[4].title}
                </span>
              </motion.div>
            </figure>
          </div>
        </div>

        <div className="mt-28 grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 lg:mt-36 lg:grid-cols-4">
          {t.story.specs.map((s, i) => {
            const Icon = SPEC_ICONS[i % SPEC_ICONS.length]
            return (
              <motion.div
                key={`${lang}-${s.label}`}
                className="group relative overflow-hidden bg-ink-2 p-6 md:p-9"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.9, ease: EASE }}
              >
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(80%_60%_at_50%_120%,rgba(212,162,76,0.18),transparent)] opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
                <Icon className="relative h-5 w-5 text-gold" strokeWidth={1.5} />
                <div className="relative mt-8 text-[11px] text-ivory/45 ltr:uppercase ltr:tracking-[0.28em]">{s.label}</div>
                <div className="relative mt-2 font-display text-xl text-ivory md:text-[1.7rem] rtl:font-bold rtl:text-lg md:rtl:text-xl">
                  {s.value}
                </div>
                <span className="absolute inset-x-0 bottom-0 h-px scale-x-0 bg-gold transition-transform duration-700 group-hover:scale-x-100 ltr:origin-left rtl:origin-right" />
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
