import { cn } from '@/utils/cn'

interface IconProps {
  className?: string
}

/** Persian eight-pointed star (khatam) */
export function EightStar({ className, outline = false }: IconProps & { outline?: boolean }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <path
        d="M12 1.5l2.6 4.1 4.8-1-1 4.8 4.1 2.6-4.1 2.6 1 4.8-4.8-1-2.6 4.1-2.6-4.1-4.8 1 1-4.8L1.5 12l4.1-2.6-1-4.8 4.8 1z"
        fill={outline ? 'none' : 'currentColor'}
        stroke="currentColor"
        strokeWidth={outline ? 1.1 : 0}
        strokeLinejoin="round"
      />
    </svg>
  )
}

function starPoints(outer: number, inner: number, count = 8): string {
  const pts: string[] = []
  for (let i = 0; i < count * 2; i++) {
    const r = i % 2 === 0 ? outer : inner
    const a = (Math.PI / count) * i - Math.PI / 2
    pts.push(`${(Math.cos(a) * r).toFixed(2)},${(Math.sin(a) * r).toFixed(2)}`)
  }
  return pts.join(' ')
}

/** Large decorative carpet medallion */
export function Rosette({ className }: IconProps) {
  const petals = Array.from({ length: 16 })
  const dots = Array.from({ length: 56 })
  return (
    <svg viewBox="-100 -100 200 200" className={className} aria-hidden fill="none" stroke="currentColor">
      <circle r="98" strokeWidth="0.45" />
      <circle r="94" strokeWidth="0.3" strokeDasharray="1 2.4" />
      {dots.map((_, i) => {
        const a = (i / dots.length) * Math.PI * 2
        return <circle key={i} cx={Math.cos(a) * 88} cy={Math.sin(a) * 88} r="0.9" fill="currentColor" stroke="none" />
      })}
      <circle r="82" strokeWidth="0.4" />
      {petals.map((_, i) => (
        <path
          key={`p${i}`}
          d="M0 -80C11 -62 11 -44 0 -31C-11 -44 -11 -62 0 -80Z"
          strokeWidth="0.45"
          transform={`rotate(${i * 22.5})`}
        />
      ))}
      {petals.map((_, i) => (
        <path
          key={`q${i}`}
          d="M0 -72C5 -62 5 -54 0 -47C-5 -54 -5 -62 0 -72Z"
          strokeWidth="0.35"
          transform={`rotate(${i * 22.5 + 11.25})`}
        />
      ))}
      <circle r="31" strokeWidth="0.4" />
      <polygon points={starPoints(28, 19)} strokeWidth="0.5" />
      <polygon points={starPoints(18, 11)} strokeWidth="0.4" transform="rotate(22.5)" />
      <circle r="7" strokeWidth="0.5" />
      <circle r="2.8" fill="currentColor" stroke="none" />
    </svg>
  )
}

/** Pointed mihrab arch outline (stretches to its box) */
export function ArchOutline({ className }: IconProps) {
  return (
    <svg viewBox="0 0 100 140" preserveAspectRatio="none" className={className} aria-hidden>
      <path
        d="M1.5 140V50.4C1.5 27.8 23 14.6 50 1.4C77 14.6 98.5 27.8 98.5 50.4V140"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
        vectorEffect="non-scaling-stroke"
      />
      <path
        d="M5.5 140V52C5.5 31 26 18.6 50 6.2C74 18.6 94.5 31 94.5 52V140"
        fill="none"
        stroke="currentColor"
        strokeOpacity="0.45"
        strokeWidth="0.8"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  )
}

export function InstagramIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
      <rect x="3" y="3" width="18" height="18" rx="5.2" />
      <circle cx="12" cy="12" r="4.1" />
      <circle cx="17.3" cy="6.7" r="1.1" fill="currentColor" stroke="none" />
    </svg>
  )
}

/** The circular play mark from the poster (top-left) */
export function PlayCircleMark({ className }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} fill="none" aria-hidden>
      <circle cx="24" cy="24" r="22" stroke="currentColor" strokeWidth="2.4" />
      <path d="M20 16.2v15.6L32.2 24z" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round" />
    </svg>
  )
}

export function BehanceMark({ className }: IconProps) {
  return (
    <span className={cn('inline-flex items-center justify-center font-en font-black leading-none tracking-tight', className)}>
      Bē
    </span>
  )
}

export function CarpetBorder({ className }: IconProps) {
  return <div className={cn('carpet-border w-full', className)} aria-hidden />
}

/** Small ornamental divider: line – star – line */
export function OrnamentDivider({ className }: IconProps) {
  return (
    <div className={cn('flex items-center gap-3 text-gold', className)} aria-hidden>
      <span className="h-px flex-1 bg-linear-to-r from-transparent to-gold/60" />
      <EightStar className="h-3.5 w-3.5" />
      <span className="h-px flex-1 bg-linear-to-l from-transparent to-gold/60" />
    </div>
  )
}
