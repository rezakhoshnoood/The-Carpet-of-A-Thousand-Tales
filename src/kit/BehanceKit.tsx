import JSZip from 'jszip'
import { ArrowLeft, Check, Copy, Download, LoaderCircle } from 'lucide-react'
import { useEffect, useLayoutEffect, useRef, useState, type ComponentType, type ReactNode } from 'react'
import { LangToggle } from '@/components/Navbar'
import { BehanceMark, CarpetBorder, InstagramIcon } from '@/components/ornaments'
import { SITE } from '@/config'
import { useI18n } from '@/i18n'
import { digits } from '@/lib/motion'
import { cn } from '@/utils/cn'
import { parseInstagramId, renderPanel, saveBlob } from './exporter'
import { CoverPanel, CreditsPanel, FilmPanel, KeyVisualPanel, MotifsPanel, StoryPanel, ThanksPanel } from './panels'

interface PanelDef {
  id: string
  file: string
  w: number
  h: number
  label: string
  Comp: ComponentType
}

function ScaledPanel({ w, h, children, innerRef }: { w: number; h: number; children: ReactNode; innerRef: (el: HTMLDivElement | null) => void }) {
  const boxRef = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState(0.5)

  useLayoutEffect(() => {
    const el = boxRef.current
    if (!el) return
    const update = () => setScale(Math.min(1, el.clientWidth / w))
    update()
    const ro = new ResizeObserver(update)
    ro.observe(el)
    return () => ro.disconnect()
  }, [w])

  return (
    <div ref={boxRef} className="w-full" style={{ maxWidth: w }}>
      <div className="relative overflow-hidden rounded-xl ring-1 ring-white/10" style={{ height: h * scale }}>
        <div className="absolute left-0 top-0" style={{ width: w, height: h, transform: `scale(${scale})`, transformOrigin: 'top left' }}>
          <div ref={innerRef} style={{ width: w, height: h }}>
            {children}
          </div>
        </div>
      </div>
    </div>
  )
}

function EmbedGenerator() {
  const { t } = useI18n()
  const [url, setUrl] = useState(SITE.instagram.reelUrl)
  const [height, setHeight] = useState(900)
  const [copied, setCopied] = useState(false)
  const id = parseInstagramId(url)
  const code = id
    ? `<iframe src="https://www.instagram.com/p/${id}/embed" width="540" height="${height}" frameborder="0" scrolling="no" allowtransparency="true"></iframe>`
    : ''

  const copy = async () => {
    if (!code) return
    try {
      await navigator.clipboard.writeText(code)
    } catch {
      const ta = document.createElement('textarea')
      ta.value = code
      document.body.appendChild(ta)
      ta.select()
      document.execCommand('copy')
      ta.remove()
    }
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1800)
  }

  return (
    <div className="rounded-3xl border border-white/10 bg-ink-2 p-6 md:p-8">
      <div className="flex items-center gap-3">
        <span className="grid h-10 w-10 place-items-center rounded-xl bg-linear-to-tr from-[#f9ce34] via-[#ee2a7b] to-[#6228d7] text-white">
          <InstagramIcon className="h-5 w-5" />
        </span>
        <h2 className="font-display text-2xl text-ivory rtl:font-bold rtl:text-xl">{t.kit.embedTitle}</h2>
      </div>
      <p className="mt-3 text-sm leading-relaxed text-ivory/60 rtl:leading-7">{t.kit.embedDesc}</p>

      <div className="mt-6 grid gap-4 sm:grid-cols-[1fr_140px]">
        <label className="block">
          <span className="text-xs text-ivory/50">{t.kit.embedInput}</span>
          <input
            dir="ltr"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            className="mt-2 w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3 font-en text-sm text-ivory outline-none transition focus:border-gold/60"
          />
        </label>
        <label className="block">
          <span className="text-xs text-ivory/50">{t.kit.embedHeight}</span>
          <input
            dir="ltr"
            type="number"
            min={400}
            max={1600}
            step={20}
            value={height}
            onChange={(e) => setHeight(Number(e.target.value) || 900)}
            className="mt-2 w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3 font-en text-sm text-ivory outline-none transition focus:border-gold/60"
          />
        </label>
      </div>

      {code ? (
        <div className="mt-5">
          <pre dir="ltr" className="no-scrollbar overflow-x-auto rounded-xl border border-white/10 bg-black/60 p-4 text-left font-mono text-[12px] leading-relaxed text-gold-light">
            {code}
          </pre>
          <button
            onClick={copy}
            className="mt-4 inline-flex items-center gap-2 rounded-full bg-gold px-5 py-2.5 text-sm font-semibold text-ink transition hover:scale-[1.03]"
          >
            {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
            {copied ? t.kit.copied : t.kit.copy}
          </button>
        </div>
      ) : (
        <p className="mt-5 rounded-xl border border-madder/40 bg-madder/10 p-4 text-sm text-ivory/80">{t.kit.invalid}</p>
      )}
    </div>
  )
}

export default function BehanceKit() {
  const { t, isFa } = useI18n()
  const [ratio, setRatio] = useState<1 | 2>(2)
  const [busy, setBusy] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const nodes = useRef<Record<string, HTMLDivElement | null>>({})
  const allRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  const panels: PanelDef[] = [
    { id: 'cover', file: '00-cover-808x632', w: 808, h: 632, label: t.kit.panels.cover, Comp: CoverPanel },
    { id: 'key', file: '01-key-visual', w: 1400, h: 1000, label: t.kit.panels.key, Comp: KeyVisualPanel },
    { id: 'story', file: '02-story', w: 1400, h: 980, label: t.kit.panels.story, Comp: StoryPanel },
    { id: 'motifs', file: '03-motifs', w: 1400, h: 1180, label: t.kit.panels.motifs, Comp: MotifsPanel },
    { id: 'film', file: '04-vertical-film', w: 1400, h: 1240, label: t.kit.panels.film, Comp: FilmPanel },
    { id: 'credits', file: '05-credits', w: 1400, h: 900, label: t.kit.panels.credits, Comp: CreditsPanel },
    { id: 'thanks', file: '06-thank-you', w: 1400, h: 720, label: t.kit.panels.thanks, Comp: ThanksPanel },
  ]

  const fileName = (p: PanelDef) => `${p.file}${ratio === 2 ? '@2x' : ''}.png`

  const exportPanel = (p: PanelDef) => {
    const node = nodes.current[p.id]
    if (!node) throw new Error(`Panel ${p.id} is not mounted`)
    return renderPanel(node, { width: p.w, height: p.h, pixelRatio: ratio, fontRoot: allRef.current ?? node })
  }

  const downloadOne = async (p: PanelDef) => {
    setBusy(p.id)
    setError(null)
    try {
      saveBlob(await exportPanel(p), fileName(p))
    } catch (e) {
      console.error(e)
      setError(t.kit.error)
    } finally {
      setBusy(null)
    }
  }

  const downloadAll = async () => {
    setBusy('all')
    setError(null)
    try {
      const zip = new JSZip()
      for (const p of panels) zip.file(fileName(p), await exportPanel(p))
      saveBlob(await zip.generateAsync({ type: 'blob' }), 'carpet-of-a-thousand-tales-behance.zip')
    } catch (e) {
      console.error(e)
      setError(t.kit.error)
    } finally {
      setBusy(null)
    }
  }

  return (
    <div className="min-h-screen bg-ink text-ivory">
      <CarpetBorder />
      <header className="mx-auto flex max-w-[1500px] flex-wrap items-center justify-between gap-4 px-5 py-6 md:px-10">
        <a href="#" className="inline-flex items-center gap-2 rounded-full border border-white/12 px-4 py-2 text-sm text-ivory/80 transition hover:border-gold/50 hover:text-ivory">
          <ArrowLeft className="h-4 w-4 rtl:-scale-x-100" />
          {t.kit.back}
        </a>
        <LangToggle />
      </header>

      <main className="mx-auto max-w-[1500px] px-5 pb-24 md:px-10">
        <section className="grid gap-10 py-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-4">
              <span className="grid h-14 w-14 place-items-center rounded-2xl bg-[#1769ff] text-2xl text-white">
                <BehanceMark />
              </span>
              <h1 className="font-display text-5xl text-ivory md:text-6xl rtl:font-black">{t.kit.title}</h1>
            </div>
            <p className="mt-6 max-w-2xl text-[15px] leading-relaxed text-ivory/65 rtl:leading-8">{t.kit.subtitle}</p>

            <div className="mt-10 rounded-3xl border border-white/10 bg-ink-2 p-6 md:p-8">
              <h2 className="text-[11px] text-gold ltr:uppercase ltr:tracking-[0.3em]">{t.kit.stepsTitle}</h2>
              <ol className="mt-5 space-y-4">
                {t.kit.steps.map((s, i) => (
                  <li key={i} className="flex gap-4">
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-gold/40 font-display text-sm text-gold">
                      {digits(i + 1, isFa)}
                    </span>
                    <span className="pt-1 text-sm leading-relaxed text-ivory/75 rtl:leading-7">{s}</span>
                  </li>
                ))}
              </ol>
              <p className="mt-6 text-xs text-ivory/45">{t.kit.tip}</p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-3">
                <span className="text-xs text-ivory/50">{t.kit.quality}</span>
                <div dir="ltr" className="flex rounded-full border border-white/10 bg-black/30 p-1">
                  {([1, 2] as const).map((r) => (
                    <button
                      key={r}
                      onClick={() => setRatio(r)}
                      className={cn('rounded-full px-3.5 py-1.5 text-xs transition', ratio === r ? 'bg-ivory text-ink' : 'text-ivory/70 hover:text-ivory')}
                    >
                      <span className={isFa ? 'font-fa' : ''}>{r === 1 ? t.kit.q1 : t.kit.q2}</span>
                    </button>
                  ))}
                </div>
              </div>
              <button
                onClick={downloadAll}
                disabled={busy !== null}
                className="inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 text-sm font-semibold text-ink shadow-[0_14px_40px_-14px_rgba(212,162,76,0.8)] transition hover:scale-[1.03] disabled:opacity-60"
              >
                {busy === 'all' ? <LoaderCircle className="h-4 w-4 animate-spin" /> : <Download className="h-4 w-4" />}
                {busy === 'all' ? t.kit.preparing : t.kit.downloadAll}
              </button>
            </div>
            {error && <p className="mt-4 text-sm text-madder">{error}</p>}
          </div>

          <div className="lg:col-span-5">
            <EmbedGenerator />
          </div>
        </section>

        <div ref={allRef} dir="ltr" className="mt-10 space-y-16">
          {panels.map((p, i) => (
            <section key={p.id}>
              <div className="mb-4 flex flex-wrap items-end justify-between gap-3" dir={isFa ? 'rtl' : 'ltr'}>
                <div>
                  <div className="font-display text-sm text-gold">{digits(String(i).padStart(2, '0'), isFa)}</div>
                  <h3 className="font-display text-2xl text-ivory rtl:font-bold">{p.label}</h3>
                  <div className="mt-1 text-xs text-ivory/45">
                    {t.kit.size}: <span dir="ltr">{p.w}×{p.h}px{ratio === 2 ? ` → ${p.w * 2}×${p.h * 2}px` : ''}</span>
                  </div>
                </div>
                <button
                  onClick={() => downloadOne(p)}
                  disabled={busy !== null}
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-5 py-2.5 text-sm text-ivory transition hover:border-gold/60 hover:bg-white/10 disabled:opacity-50"
                >
                  {busy === p.id ? <LoaderCircle className="h-4 w-4 animate-spin" /> : <Download className="h-4 w-4" />}
                  {busy === p.id ? t.kit.downloading : t.kit.download}
                </button>
              </div>
              <ScaledPanel w={p.w} h={p.h} innerRef={(el) => (nodes.current[p.id] = el)}>
                <p.Comp />
              </ScaledPanel>
            </section>
          ))}
        </div>
      </main>
    </div>
  )
}
