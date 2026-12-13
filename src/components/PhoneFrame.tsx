import type { CSSProperties, ReactNode } from 'react'
import { cn } from '@/utils/cn'

interface PhoneFrameProps {
  children?: ReactNode
  className?: string
  style?: CSSProperties
  time?: string
  statusBar?: boolean
  /** light (white) status bar text */
  statusLight?: boolean
  glare?: boolean
}

/** A pure-CSS iPhone mockup. Size it with a width class — the height follows the 9:19.5 ratio. */
export function PhoneFrame({
  children,
  className,
  style,
  time = '9:41',
  statusBar = true,
  statusLight = true,
  glare = true,
}: PhoneFrameProps) {
  return (
    <div dir="ltr" className={cn('@container relative aspect-[9/19.5] select-none', className)} style={style}>
      {/* hardware buttons */}
      <span className="absolute left-[-1.3%] top-[16.5%] h-[3.4%] w-[1.6%] rounded-l-[2px] bg-linear-to-b from-[#7d7368] to-[#3c3731]" />
      <span className="absolute left-[-1.3%] top-[23%] h-[6.8%] w-[1.6%] rounded-l-[2px] bg-linear-to-b from-[#7d7368] to-[#3c3731]" />
      <span className="absolute left-[-1.3%] top-[31.5%] h-[6.8%] w-[1.6%] rounded-l-[2px] bg-linear-to-b from-[#7d7368] to-[#3c3731]" />
      <span className="absolute right-[-1.3%] top-[26%] h-[10.5%] w-[1.6%] rounded-r-[2px] bg-linear-to-b from-[#7d7368] to-[#3c3731]" />

      {/* titanium frame */}
      <div
        className="absolute inset-0 rounded-[15.5cqw] p-[1.7cqw] shadow-[0_60px_120px_-40px_rgba(0,0,0,0.95),0_0_0_1px_rgba(255,255,255,0.06)]"
        style={{
          background:
            'linear-gradient(145deg,#a39789 0%,#4d463f 20%,#cfc4b6 46%,#3d3833 70%,#958a7e 100%)',
        }}
      >
        <div className="relative h-full w-full rounded-[13.8cqw] bg-black p-[3.3cqw]">
          <div
            className="relative h-full w-full overflow-hidden rounded-[10.6cqw] bg-[#0c0c0c]"
            style={{ transform: 'translateZ(0)' }}
          >
            {children}
            {statusBar && <StatusBar time={time} light={statusLight} />}
            {/* dynamic island */}
            <div className="absolute left-1/2 top-[2.6cqw] z-40 h-[8.6cqw] w-[30cqw] -translate-x-1/2 rounded-full bg-black" />
          </div>
        </div>
      </div>

      {glare && (
        <div
          className="pointer-events-none absolute inset-0 z-50 rounded-[15.5cqw]"
          style={{
            background:
              'linear-gradient(118deg, rgba(255,255,255,0.15) 0%, rgba(255,255,255,0.035) 22%, transparent 36%, transparent 78%, rgba(255,255,255,0.05) 100%)',
          }}
        />
      )}
    </div>
  )
}

function StatusBar({ time, light }: { time: string; light: boolean }) {
  return (
    <div
      className={cn(
        'pointer-events-none absolute inset-x-0 top-0 z-30 flex items-center justify-between px-[7cqw] pt-[4.2cqw] font-en font-semibold',
        light ? 'text-white' : 'text-black',
      )}
      style={{ fontSize: '4.2cqw' }}
    >
      <span className="w-[20cqw] text-center tracking-tight">{time}</span>
      <span className="flex items-center gap-[1.3cqw]">
        <svg viewBox="0 0 18 12" className="h-[3.2cqw] w-auto" fill="currentColor" aria-hidden>
          <rect x="0" y="8" width="3" height="4" rx="0.8" />
          <rect x="5" y="5.5" width="3" height="6.5" rx="0.8" />
          <rect x="10" y="3" width="3" height="9" rx="0.8" />
          <rect x="15" y="0" width="3" height="12" rx="0.8" />
        </svg>
        <svg viewBox="0 0 16 12" className="h-[3.2cqw] w-auto" fill="currentColor" aria-hidden>
          <path d="M8 2.2c2.4 0 4.6.9 6.3 2.5l1.2-1.3A10.6 10.6 0 0 0 8 .4C5.2.4 2.5 1.5.5 3.4l1.2 1.3A9 9 0 0 1 8 2.2z" />
          <path d="M8 5.6c1.5 0 2.9.6 4 1.6l1.2-1.3A7.6 7.6 0 0 0 8 3.8c-2 0-3.8.8-5.2 2.1L4 7.2c1.1-1 2.5-1.6 4-1.6z" />
          <path d="M8 9.1c.7 0 1.3.3 1.8.7L8 11.7 6.2 9.8c.5-.4 1.1-.7 1.8-.7z" />
        </svg>
        <span className="relative flex h-[3.6cqw] w-[7cqw] items-center rounded-[1.1cqw] border border-current/40 p-[0.45cqw]">
          <span className="h-full w-[78%] rounded-[0.6cqw] bg-current" />
          <span className="absolute -right-[1.1cqw] top-1/2 h-[1.4cqw] w-[0.6cqw] -translate-y-1/2 rounded-r-sm bg-current/50" />
        </span>
      </span>
    </div>
  )
}
