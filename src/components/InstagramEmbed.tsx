import { LoaderCircle } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { cn } from '@/utils/cn'

/** Official Instagram iframe embed — auto-resizes using Instagram's MEASURE messages */
export function InstagramEmbed({ url, className }: { url: string; className?: string }) {
  const ref = useRef<HTMLIFrameElement>(null)
  const [height, setHeight] = useState(820)
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    const onMessage = (e: MessageEvent) => {
      if (!ref.current || e.source !== ref.current.contentWindow) return
      let data: unknown = e.data
      if (typeof data === 'string') {
        try {
          data = JSON.parse(data)
        } catch {
          return
        }
      }
      const d = data as { type?: string; details?: { height?: number } } | null
      if (d && d.type === 'MEASURE' && typeof d.details?.height === 'number') {
        setHeight(Math.max(420, Math.ceil(d.details.height)))
      }
    }
    window.addEventListener('message', onMessage)
    return () => window.removeEventListener('message', onMessage)
  }, [])

  return (
    <div className={cn('relative w-full bg-white', className)}>
      {!loaded && (
        <div className="absolute inset-0 z-10 flex items-start justify-center bg-white pt-40">
          <LoaderCircle className="h-7 w-7 animate-spin text-neutral-400" />
        </div>
      )}
      <iframe
        ref={ref}
        src={url}
        title="Instagram — The Carpet of a Thousand Tales"
        className="block w-full border-0 bg-white"
        style={{ height }}
        scrolling="no"
        allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
        allowFullScreen
        onLoad={() => setLoaded(true)}
      />
    </div>
  )
}
