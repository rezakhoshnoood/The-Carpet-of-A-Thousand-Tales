import { AnimatePresence, motion } from 'framer-motion'
import { Bookmark, Heart, MessageCircle, Send } from 'lucide-react'
import { useEffect, useState } from 'react'
import { IMG } from '@/config'

const SLIDES = [IMG.poster, IMG.lamp, IMG.tree, IMG.horse, IMG.prince, IMG.shirley]

/** A silent, animated preview of the genuine carpet and details. The full film plays later in the page. */
export function HeroScreen({ active }: { active: boolean }) {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    if (!active) return
    const id = window.setInterval(() => setIndex((i) => (i + 1) % SLIDES.length), 3400)
    return () => window.clearInterval(id)
  }, [active])

  return (
    <div className="absolute inset-0 overflow-hidden bg-black">
      <AnimatePresence initial={false}>
        <motion.img
          key={index}
          src={SLIDES[index]}
          alt=""
          draggable={false}
          className="absolute inset-0 h-full w-full object-cover"
          initial={{ opacity: 0, scale: 1.2 }}
          animate={{ opacity: 1, scale: 1.04 }}
          exit={{ opacity: 0, transition: { duration: 0.3, delay: 1.2 } }}
          transition={{ opacity: { duration: 1.2, ease: 'easeInOut' }, scale: { duration: 5.5, ease: 'linear' } }}
        />
      </AnimatePresence>

      <ReelsOverlay />
    </div>
  )
}

function ReelsOverlay() {
  return (
    <div className="pointer-events-none absolute inset-0 z-20 font-en text-white">
      <div className="absolute inset-x-0 top-0 h-[26%] bg-linear-to-b from-black/55 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-[48%] bg-linear-to-t from-black/85 via-black/35 to-transparent" />

      <div className="absolute left-[5.5cqw] top-[16cqw] font-bold" style={{ fontSize: '5cqw' }}>
        Reels
      </div>

      <div className="absolute bottom-[30cqw] right-[3.6cqw] flex flex-col items-center gap-[5.4cqw]" style={{ fontSize: '2.9cqw' }}>
        <span className="flex flex-col items-center gap-[1cqw]">
          <Heart className="h-[7.2cqw] w-[7.2cqw] fill-[#ff3040] text-[#ff3040]" />
        </span>
        <MessageCircle className="h-[7cqw] w-[7cqw]" />
        <Send className="h-[6.6cqw] w-[6.6cqw]" />
        <Bookmark className="h-[6.6cqw] w-[6.6cqw]" />
        <span className="mt-[1cqw] h-[7.4cqw] w-[7.4cqw] animate-spin-slow overflow-hidden rounded-[2cqw] border-[0.6cqw] border-white">
          <img src={IMG.poster} alt="" className="h-full w-full object-cover" />
        </span>
      </div>

      <div className="absolute bottom-[8cqw] left-[4.6cqw] right-[17cqw]">
        <div className="flex items-center gap-[2.2cqw]">
          <span className="grid h-[8.8cqw] w-[8.8cqw] shrink-0 place-items-center rounded-full bg-linear-to-tr from-[#f9ce34] via-[#ee2a7b] to-[#6228d7] p-[0.55cqw]">
            <span className="grid h-full w-full place-items-center rounded-full bg-[#2a1d14] font-bold" style={{ fontSize: '2.8cqw' }}>
              AH
            </span>
          </span>
          <span className="truncate font-semibold" style={{ fontSize: '3.6cqw' }}>
            amirhossein_haghighi
          </span>
          <span className="shrink-0 rounded-[1.6cqw] border border-white/70 px-[2cqw] py-[0.5cqw] font-semibold" style={{ fontSize: '3cqw' }}>
            Follow
          </span>
        </div>
        <p className="mt-[2.6cqw] leading-snug" style={{ fontSize: '3.4cqw' }}>
          <span dir="rtl" className="font-fa">
            قالی هزار داستان
          </span>{' '}
          · The Carpet of a Thousand Tales
        </p>
        <div className="mt-[2cqw] flex items-center gap-[1.6cqw] text-white/90" style={{ fontSize: '3cqw' }}>
          <span>♪</span>
          <span className="truncate">Original audio · Amin Bahrami</span>
        </div>
      </div>
    </div>
  )
}
