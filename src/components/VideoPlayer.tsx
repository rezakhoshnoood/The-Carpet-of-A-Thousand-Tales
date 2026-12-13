import { AnimatePresence, motion } from 'framer-motion'
import { LoaderCircle, Maximize, Pause, Play, Volume2, VolumeX } from 'lucide-react'
import { useCallback, useEffect, useRef, useState, type PointerEvent as ReactPointerEvent, type RefObject } from 'react'
import { useI18n } from '@/i18n'
import { formatTime } from '@/lib/motion'
import { cn } from '@/utils/cn'

interface VideoPlayerProps {
  src: string
  poster: string
  ambientRef?: RefObject<HTMLCanvasElement | null>
  onStatus?: (status: 'ok' | 'error') => void
  onDuration?: (seconds: number) => void
}

/** Custom vertical player that lives inside the phone screen */
export function VideoPlayer({ src, poster, ambientRef, onStatus, onDuration }: VideoPlayerProps) {
  const { t } = useI18n()
  const videoRef = useRef<HTMLVideoElement>(null)
  const barRef = useRef<HTMLDivElement>(null)
  const hideTimer = useRef<number | undefined>(undefined)
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading')
  const [playing, setPlaying] = useState(false)
  const [started, setStarted] = useState(false)
  const [buffering, setBuffering] = useState(false)
  const [muted, setMuted] = useState(false)
  const [time, setTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [buffered, setBuffered] = useState(0)
  const [controls, setControls] = useState(true)

  const poke = useCallback(() => {
    setControls(true)
    window.clearTimeout(hideTimer.current)
    hideTimer.current = window.setTimeout(() => {
      if (videoRef.current && !videoRef.current.paused) setControls(false)
    }, 2600)
  }, [])

  useEffect(() => () => window.clearTimeout(hideTimer.current), [])

  const toggle = useCallback(() => {
    const v = videoRef.current
    if (!v) return
    if (v.paused || v.ended) {
      setStarted(true)
      v.play().catch(() => {
        v.muted = true
        setMuted(true)
        v.play().catch(() => undefined)
      })
    } else {
      v.pause()
    }
    poke()
  }, [poke])

  const toggleMute = () => {
    const v = videoRef.current
    if (!v) return
    v.muted = !v.muted
    setMuted(v.muted)
    poke()
  }

  const fullscreen = () => {
    const v = videoRef.current as (HTMLVideoElement & { webkitEnterFullscreen?: () => void }) | null
    if (!v) return
    if (typeof v.requestFullscreen === 'function') {
      v.requestFullscreen().catch(() => v.webkitEnterFullscreen?.())
    } else {
      v.webkitEnterFullscreen?.()
    }
  }

  const seekTo = (clientX: number) => {
    const bar = barRef.current
    const v = videoRef.current
    if (!bar || !v || !duration) return
    const r = bar.getBoundingClientRect()
    const p = Math.min(1, Math.max(0, (clientX - r.left) / r.width))
    v.currentTime = p * duration
    setTime(p * duration)
  }

  const onBarDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    e.stopPropagation()
    seekTo(e.clientX)
    const move = (ev: PointerEvent) => seekTo(ev.clientX)
    const up = () => {
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerup', up)
    }
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerup', up)
    poke()
  }

  // ambient light: paint the current frame into the blurred canvas behind the phone
  useEffect(() => {
    if (!playing) return
    const v = videoRef.current
    const c = ambientRef?.current
    if (!v || !c) return
    const ctx = c.getContext('2d')
    if (!ctx) return
    let raf = 0
    let last = 0
    const draw = (now: number) => {
      if (now - last > 90) {
        last = now
        try {
          ctx.drawImage(v, 0, 0, c.width, c.height)
        } catch {
          /* cross-origin video — ignore */
        }
      }
      raf = requestAnimationFrame(draw)
    }
    raf = requestAnimationFrame(draw)
    return () => cancelAnimationFrame(raf)
  }, [playing, ambientRef])

  // auto-pause when scrolled away
  useEffect(() => {
    const v = videoRef.current
    if (!v) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting && !v.paused) v.pause()
      },
      { threshold: 0.2 },
    )
    io.observe(v)
    return () => io.disconnect()
  }, [])

  const progress = duration ? Math.min(1, time / duration) : 0

  return (
    <div
      className="absolute inset-0 bg-black outline-none"
      tabIndex={0}
      onPointerMove={poke}
      onKeyDown={(e) => {
        if (e.key === ' ' || e.key === 'k') {
          e.preventDefault()
          toggle()
        } else if (e.key === 'm') toggleMute()
      }}
      data-cursor={!playing && status !== 'error' ? 'play' : undefined}
    >
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        playsInline
        preload="metadata"
        className="absolute inset-0 h-full w-full object-contain"
        onLoadedMetadata={(e) => {
          const d = e.currentTarget.duration
          setDuration(d)
          setStatus('ready')
          onStatus?.('ok')
          if (Number.isFinite(d)) onDuration?.(d)
        }}
        onError={() => {
          setStatus('error')
          onStatus?.('error')
        }}
        onPlay={() => {
          setPlaying(true)
          poke()
        }}
        onPause={() => {
          setPlaying(false)
          setControls(true)
        }}
        onEnded={() => {
          setPlaying(false)
          setControls(true)
        }}
        onWaiting={() => setBuffering(true)}
        onPlaying={() => setBuffering(false)}
        onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
        onProgress={(e) => {
          const v = e.currentTarget
          if (v.buffered.length && v.duration) setBuffered(v.buffered.end(v.buffered.length - 1) / v.duration)
        }}
        onClick={toggle}
      />

      {/* poster + title before the first play */}
      <AnimatePresence>
        {!started && (
          <motion.div className="pointer-events-none absolute inset-0" exit={{ opacity: 0 }} transition={{ duration: 0.7 }}>
            <img src={poster} alt="" className="absolute inset-0 h-full w-full object-cover" />
            <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/15 to-black/45" />
            <div className="absolute inset-x-0 bottom-[14cqw] px-[7cqw] text-center">
              <div dir="rtl" className="font-nastaliq leading-[2] text-white" style={{ fontSize: '9cqw' }}>
                قالی هزار داستان
              </div>
              <div className="font-en uppercase text-white/70" style={{ fontSize: '2.7cqw', letterSpacing: '0.35em' }}>
                The Carpet of a Thousand Tales
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* big play button */}
      <AnimatePresence>
        {!playing && status !== 'error' && (
          <motion.button
            key="big-play"
            onClick={toggle}
            aria-label={t.film.play}
            className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-[3.5cqw]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
          >
            <span className="relative grid h-[22cqw] w-[22cqw] place-items-center">
              <span className="absolute inset-0 animate-pulse-ring rounded-full bg-gold/50" />
              <span className="absolute inset-0 rounded-full border border-white/40 bg-white/15 backdrop-blur-md" />
              <Play className="relative h-[8cqw] w-[8cqw] translate-x-[0.5cqw] fill-white text-white" />
            </span>
            {!started && (
              <span className="rounded-full bg-black/45 px-[3.6cqw] py-[1.4cqw] text-white backdrop-blur-sm" style={{ fontSize: '3.4cqw' }}>
                {status === 'loading' ? t.film.loading : t.film.playFilm}
              </span>
            )}
          </motion.button>
        )}
      </AnimatePresence>

      {buffering && playing && (
        <div className="pointer-events-none absolute inset-0 z-10 grid place-items-center">
          <LoaderCircle className="h-[10cqw] w-[10cqw] animate-spin text-white/80" />
        </div>
      )}

      {/* controls */}
      <div
        dir="ltr"
        className={cn(
          'absolute inset-x-0 bottom-0 z-20 bg-linear-to-t from-black/85 via-black/45 to-transparent px-[5cqw] pb-[6.5cqw] pt-[16cqw] transition-opacity duration-500',
          started && controls ? 'opacity-100' : 'pointer-events-none opacity-0',
        )}
      >
        <div ref={barRef} onPointerDown={onBarDown} className="group/bar relative h-[6cqw] cursor-pointer touch-none">
          <div className="absolute inset-x-0 top-1/2 h-[0.9cqw] -translate-y-1/2 overflow-hidden rounded-full bg-white/20 transition-[height] duration-200 group-hover/bar:h-[1.4cqw]">
            <div className="absolute inset-y-0 left-0 bg-white/25" style={{ width: `${buffered * 100}%` }} />
            <div className="absolute inset-y-0 left-0 bg-linear-to-r from-gold to-gold-light" style={{ width: `${progress * 100}%` }} />
          </div>
          <div
            className="absolute top-1/2 h-[3.4cqw] w-[3.4cqw] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow-[0_0_0_4px_rgba(212,162,76,0.35)]"
            style={{ left: `${progress * 100}%` }}
          />
        </div>
        <div className="mt-[1.5cqw] flex items-center gap-[3cqw] text-white">
          <button
            onClick={toggle}
            aria-label={playing ? t.film.pause : t.film.play}
            className="grid h-[9.5cqw] w-[9.5cqw] place-items-center rounded-full bg-white/10 transition hover:bg-white/20"
          >
            {playing ? <Pause className="h-[4.4cqw] w-[4.4cqw] fill-current" /> : <Play className="h-[4.4cqw] w-[4.4cqw] fill-current" />}
          </button>
          <span className="font-en tabular-nums text-white/85" style={{ fontSize: '3.2cqw' }}>
            {formatTime(time)} / {formatTime(duration)}
          </span>
          <span className="flex-1" />
          <button
            onClick={toggleMute}
            aria-label={muted ? t.film.unmute : t.film.mute}
            className="grid h-[9.5cqw] w-[9.5cqw] place-items-center rounded-full bg-white/10 transition hover:bg-white/20"
          >
            {muted ? <VolumeX className="h-[4.6cqw] w-[4.6cqw]" /> : <Volume2 className="h-[4.6cqw] w-[4.6cqw]" />}
          </button>
          <button
            onClick={fullscreen}
            aria-label={t.film.fullscreen}
            className="grid h-[9.5cqw] w-[9.5cqw] place-items-center rounded-full bg-white/10 transition hover:bg-white/20"
          >
            <Maximize className="h-[4.4cqw] w-[4.4cqw]" />
          </button>
        </div>
      </div>
    </div>
  )
}
