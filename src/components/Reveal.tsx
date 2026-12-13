import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion'
import { Fragment, useRef, type ReactNode } from 'react'
import { useI18n } from '@/i18n'
import { EASE } from '@/lib/motion'
import { cn } from '@/utils/cn'

/** Words slide up from a mask, one after another */
export function RevealWords({
  text,
  className,
  wordClassName,
  delay = 0,
  stagger = 0.06,
}: {
  text: string
  className?: string
  wordClassName?: string
  delay?: number
  stagger?: number
}) {
  const words = text.split(' ')
  // The trigger lives on the (unclipped) parent; words inherit the variant with a stagger.
  return (
    <motion.span
      className={cn('block', className)}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-6% 0px' }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: stagger, delayChildren: delay } } }}
    >
      {words.map((w, i) => (
        <Fragment key={`${w}-${i}`}>
          <span className="inline-block overflow-hidden py-[0.14em] -my-[0.14em] align-bottom">
            <motion.span
              className={cn('inline-block', wordClassName)}
              variants={{
                hidden: { y: '115%', rotate: 4 },
                show: { y: '0%', rotate: 0, transition: { duration: 1, ease: EASE } },
              }}
            >
              {w}
            </motion.span>
          </span>
          {i < words.length - 1 ? ' ' : null}
        </Fragment>
      ))}
    </motion.span>
  )
}

export function FadeIn({
  children,
  className,
  delay = 0,
  y = 28,
}: {
  children: ReactNode
  className?: string
  delay?: number
  y?: number
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-10% 0px' }}
      transition={{ duration: 1, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  )
}

export function SectionHeading({
  index,
  label,
  title,
  className,
  titleClassName,
  center = false,
}: {
  index: string
  label: string
  title: string
  className?: string
  titleClassName?: string
  center?: boolean
}) {
  const { lang } = useI18n()
  return (
    <div className={cn(center && 'text-center', className)}>
      <motion.div
        className={cn('flex items-center gap-3 text-[11px] font-medium text-gold ltr:uppercase ltr:tracking-[0.35em]', center && 'justify-center')}
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: EASE }}
      >
        <span className="font-display text-sm ltr:tracking-normal">{index}</span>
        <motion.span
          className="h-px w-12 bg-gold/60 ltr:origin-left rtl:origin-right"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.2, ease: EASE }}
        />
        <span>{label}</span>
      </motion.div>
      <h2
        key={lang}
        className={cn(
          'mt-6 font-display text-[clamp(2.4rem,6vw,5.4rem)] font-medium leading-[1.02] text-ivory rtl:font-extrabold rtl:leading-[1.3]',
          titleClassName,
        )}
      >
        <RevealWords text={title} />
      </h2>
    </div>
  )
}

/** Scroll-scrubbed reading effect: each word lights up as you scroll */
export function ScrollRevealText({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.5'] })
  const words = text.split(' ')
  return (
    <p ref={ref} className={className}>
      {words.map((w, i) => (
        <Word key={`${w}-${i}`} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>
          {w}
        </Word>
      ))}
    </p>
  )
}

function Word({ children, progress, range }: { children: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.14, 1])
  const blur = useTransform(progress, range, [4, 0])
  const filter = useTransform(blur, (b) => `blur(${b}px)`)
  return (
    <>
      <motion.span style={{ opacity, filter }} className="inline">
        {children}
      </motion.span>{' '}
    </>
  )
}
