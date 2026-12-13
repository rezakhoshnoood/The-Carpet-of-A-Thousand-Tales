import { dict } from '@/i18n'
import { cn } from '@/utils/cn'
import { EightStar } from './ornaments'

function Track({
  items,
  reverse = false,
  itemClass,
  speed = 'normal',
}: {
  items: string[]
  reverse?: boolean
  itemClass: (index: number) => string
  speed?: 'normal' | 'fast'
}) {
  return (
    <div dir="ltr" className="flex overflow-hidden">
      {[0, 1].map((k) => (
        <div
          key={k}
          aria-hidden={k === 1}
          className={cn(
            'flex shrink-0 items-center gap-10 pr-10',
            speed === 'fast' ? 'animate-marquee-fast' : 'animate-marquee',
            reverse && '[animation-direction:reverse]',
          )}
        >
          {items.map((it, i) => (
            <span key={i} className="flex shrink-0 items-center gap-10">
              <span className={cn('whitespace-nowrap', itemClass(i))} dir={i % 2 ? 'rtl' : 'ltr'}>
                {it}
              </span>
              <EightStar className="h-5 w-5 shrink-0 text-gold" />
            </span>
          ))}
        </div>
      ))}
    </div>
  )
}

function interleave(a: string[], b: string[]): string[] {
  const out: string[] = []
  a.forEach((item, i) => {
    out.push(item)
    if (b[i]) out.push(b[i])
  })
  return out
}

/** Two crossing woven bands with bilingual scrolling titles */
export function MarqueeBand() {
  const items = interleave(dict.en.marquee, dict.fa.marquee)
  return (
    <section aria-hidden className="relative z-10 overflow-hidden py-14 md:py-20">
      <div className="relative -ms-[5%] w-[110%] -rotate-2 border-y border-gold/40 bg-crimson py-4 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.85)]">
        <div className="pointer-events-none absolute inset-0 bg-[repeating-linear-gradient(90deg,rgba(0,0,0,0.12)_0_2px,transparent_2px_6px)] opacity-40" />
        <Track
          items={items}
          itemClass={(i) =>
            i % 2
              ? 'font-nastaliq text-[1.9rem] leading-[1.7] text-ivory md:text-[2.3rem]'
              : 'font-en-display text-4xl italic text-ivory md:text-5xl'
          }
        />
      </div>
      <div className="relative -ms-[5%] -mt-3 w-[110%] rotate-[1.4deg] border-y border-white/10 bg-ink-2 py-3.5">
        <Track
          reverse
          speed="fast"
          items={items}
          itemClass={(i) => (i % 2 ? 'font-fa text-sm text-gold-light/90' : 'font-en text-xs uppercase tracking-[0.4em] text-gold')}
        />
      </div>
    </section>
  )
}
