import { motion } from 'framer-motion'
import { useId } from 'react'
import { EASE } from '@/lib/motion'
import { cn } from '@/utils/cn'

const VINES = [
  'M70 98C66 64 102 46 138 53C164 58 178 44 194 33',
  'M206 33C222 44 236 58 262 53C298 46 334 64 330 98',
  'M246 206C272 226 312 226 338 204C356 190 364 170 354 152',
  'M154 206C128 226 88 226 62 204C44 190 36 170 46 152',
]

const TENDRILS = [
  'M118 50C110 36 122 25 133 31C140 35 137 44 130 42',
  'M282 50C290 36 278 25 267 31C260 35 263 44 270 42',
  'M300 220C304 234 322 238 328 228C332 220 324 215 318 219',
  'M100 220C96 234 78 238 72 228C68 220 76 215 82 219',
]

// x, y, rotation, scale
const LEAVES: [number, number, number, number][] = [
  [92, 57, -150, 1],
  [150, 53, -18, 0.9],
  [176, 42, -40, 0.72],
  [250, 53, 198, 0.9],
  [224, 42, 220, 0.72],
  [308, 57, -30, 1],
  [276, 222, 18, 0.95],
  [346, 180, -72, 0.9],
  [320, 216, -12, 0.78],
  [124, 222, 162, 0.95],
  [54, 180, -108, 0.9],
  [80, 216, 192, 0.78],
]

// x, y, radius
const FLOWERS: [number, number, number][] = [
  [200, 30, 15],
  [354, 150, 9.5],
  [46, 150, 9.5],
  [70, 100, 5.5],
  [330, 100, 5.5],
  [246, 206, 5],
  [154, 206, 5],
]

interface CalligraphyProps {
  className?: string
  /** start the drawing animation */
  play?: boolean
  delay?: number
  /** set false for static rendering (exports) */
  animated?: boolean
  textClassName?: string
}

/** “قالی هزار داستان” in Nastaliq with a hand-drawn illuminated (tazhib) vine ornament */
export function CalligraphyLogo({ className, play = true, delay = 0, animated = true, textClassName }: CalligraphyProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const on = !animated || play
  const petal = `petal-${uid}`
  const leaf = `leaf-${uid}`

  return (
    <div className={cn('@container relative aspect-[16/10] w-full', className)}>
      <svg viewBox="0 0 400 250" className="absolute inset-0 h-full w-full" aria-hidden>
        <defs>
          <linearGradient id={petal} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#f6d77e" />
            <stop offset="1" stopColor="#d9962f" />
          </linearGradient>
          <linearGradient id={leaf} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#8dbb57" />
            <stop offset="1" stopColor="#386b31" />
          </linearGradient>
        </defs>

        {VINES.map((d, i) => (
          <motion.path
            key={`v${i}`}
            d={d}
            fill="none"
            stroke="#4d7f3c"
            strokeWidth="2.4"
            strokeLinecap="round"
            initial={animated ? { pathLength: 0, opacity: 0 } : false}
            animate={on ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }}
            transition={{ duration: 1.6, delay: delay + i * 0.12, ease: EASE }}
          />
        ))}
        {TENDRILS.map((d, i) => (
          <motion.path
            key={`t${i}`}
            d={d}
            fill="none"
            stroke="#6f9f45"
            strokeWidth="1.5"
            strokeLinecap="round"
            initial={animated ? { pathLength: 0, opacity: 0 } : false}
            animate={on ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }}
            transition={{ duration: 1.1, delay: delay + 0.7 + i * 0.1, ease: EASE }}
          />
        ))}
        {LEAVES.map(([x, y, r, s], i) => (
          <g key={`l${i}`} transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
            <motion.g
              initial={animated ? { scale: 0, opacity: 0 } : false}
              animate={on ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
              transition={{ duration: 0.8, delay: delay + 0.9 + i * 0.05, ease: EASE }}
              style={{ originX: 0, originY: 0.5 }}
            >
              <path d="M0 0C5 -8 17 -8 23 0C17 8 5 8 0 0Z" fill={`url(#${leaf})`} />
              <path d="M2 0H20" stroke="#2c5226" strokeWidth="0.8" strokeLinecap="round" />
            </motion.g>
          </g>
        ))}
        {FLOWERS.map(([x, y, r], i) => (
          <g key={`f${i}`} transform={`translate(${x} ${y})`}>
            <motion.g
              initial={animated ? { scale: 0, rotate: -120, opacity: 0 } : false}
              animate={on ? { scale: 1, rotate: 0, opacity: 1 } : { scale: 0, rotate: -120, opacity: 0 }}
              transition={{ duration: 1, delay: delay + 1.15 + i * 0.07, ease: EASE }}
            >
              {Array.from({ length: 8 }).map((_, k) => (
                <ellipse
                  key={k}
                  cx={0}
                  cy={-r * 0.58}
                  rx={r * 0.34}
                  ry={r * 0.58}
                  transform={`rotate(${k * 45})`}
                  fill={`url(#${petal})`}
                  stroke="#b8792a"
                  strokeWidth="0.4"
                />
              ))}
              <circle r={r * 0.42} fill="#c9622b" />
              <circle r={r * 0.2} fill="#6e1f16" />
            </motion.g>
          </g>
        ))}
      </svg>

      <div className="absolute inset-0 flex items-center justify-center pt-[3.5cqw]">
        <motion.span
          dir="rtl"
          lang="fa"
          className={cn('whitespace-nowrap font-nastaliq font-bold leading-[2] text-white', textClassName)}
          style={{ fontSize: '13.4cqw', textShadow: '0 6px 26px rgba(0,0,0,0.45), 0 1px 0 rgba(0,0,0,0.25)' }}
          initial={animated ? { clipPath: 'inset(-60% -12% -60% 100%)', opacity: 0.3 } : false}
          animate={
            on
              ? { clipPath: 'inset(-60% -12% -60% 0%)', opacity: 1 }
              : { clipPath: 'inset(-60% -12% -60% 100%)', opacity: 0.3 }
          }
          transition={{ duration: 1.7, delay: delay + 0.25, ease: EASE }}
        >
          قالی هزار داستان
        </motion.span>
      </div>
    </div>
  )
}
