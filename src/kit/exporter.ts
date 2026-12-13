import { getFontEmbedCSS, toBlob } from 'html-to-image'

let fontCSSPromise: Promise<string> | null = null

const isSafari = () => /^((?!chrome|android).)*safari/i.test(navigator.userAgent)

interface RenderOptions {
  width: number
  height: number
  pixelRatio: number
  /** element whose fonts should be embedded (defaults to node) */
  fontRoot?: HTMLElement
}

/** Renders a DOM node to a PNG blob at an exact pixel size */
export async function renderPanel(node: HTMLElement, { width, height, pixelRatio, fontRoot }: RenderOptions): Promise<Blob> {
  if (!fontCSSPromise) {
    fontCSSPromise = getFontEmbedCSS(fontRoot ?? node).catch((err) => {
      console.warn('[behance-kit] font embedding failed', err)
      return ''
    })
  }
  const fontEmbedCSS = await fontCSSPromise
  const options = {
    width,
    height,
    pixelRatio,
    backgroundColor: '#0a0a0b',
    cacheBust: false,
    ...(fontEmbedCSS ? { fontEmbedCSS } : {}),
  }
  // Safari needs a warm-up pass to decode images & fonts
  if (isSafari()) await toBlob(node, options).catch(() => null)
  const blob = await toBlob(node, options)
  if (!blob) throw new Error('Export produced an empty image')
  return blob
}

export function saveBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  document.body.appendChild(a)
  a.click()
  a.remove()
  window.setTimeout(() => URL.revokeObjectURL(url), 5000)
}

export function parseInstagramId(input: string): string | null {
  const m = input.match(/instagram\.com\/(?:[A-Za-z0-9_.]+\/)?(?:p|reel|reels|tv)\/([A-Za-z0-9_-]+)/i)
  return m ? m[1] : null
}
