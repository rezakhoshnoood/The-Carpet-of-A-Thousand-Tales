import { AnimatePresence, motion } from 'framer-motion'
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import type { ImgKey } from './config'
import { EASE_IN_OUT } from './lib/motion'

export type Lang = 'en' | 'fa'

const en = {
  meta: { title: 'The Carpet of a Thousand Tales — Short Animation' },
  nav: { story: 'Story', motifs: 'Motifs', film: 'Film', credits: 'Credits', watch: 'Watch', menu: 'Menu', close: 'Close' },
  common: { instagram: 'Instagram', behance: 'Behance', brand: 'The Carpet of a Thousand Tales' },
  preloader: { weaving: 'Weaving a thousand tales', tales: 'tales' },
  hero: {
    eyebrow: 'Short Animation · Vertical Teaser',
    title1: 'The Carpet of',
    title2: 'A Thousand Tales',
    watch: 'Watch the film',
    instagram: 'View on Instagram',
    scroll: 'Scroll to unfold the tale',
  },
  team: [
    { role: 'Direct By', name: 'Khashayar Mahmoodabadi', img: 'shirley' as ImgKey },
    { role: 'Sound Design By', name: 'Amin Bahrami', img: 'lamp' as ImgKey },
    { role: 'Image & Animation Production By', name: 'Reza Khoshnood', img: 'prince' as ImgKey },
  ],
  marquee: ['The Carpet of a Thousand Tales', 'If carpets could speak', 'Safavid Persia', 'Short Animation', 'Vertical Teaser'],
  story: {
    index: '01',
    label: 'The Story',
    title: 'If carpets could speak…',
    statement:
      'Look at this carpet only as a decoration, and you will miss its most important part. Every face, every horseman and every flower woven into its threads hides a fragment of a historical tale.',
    p1: 'The Carpet of a Thousand Tales is a short vertical animation — an attempt to hear the voices of characters who have lived in silence for centuries.',
    p2: 'Through the whispers of the motifs, the story reaches Anthony Shirley: the traveler and diplomat who came to Safavid Persia four hundred years ago and became part of this land’s history.',
    quote: 'If carpets could speak, perhaps this is the story they would tell.',
    imageCaption: 'The original carpet, from its woven border to the final portrait.',
    specs: [
      { label: 'Format', value: 'Vertical · 9:16' },
      { label: 'Genre', value: 'Short Animation' },
      { label: 'Era', value: 'Safavid Persia' },
      { label: 'Platform', value: 'Instagram Reels' },
    ],
  },
  motifs: {
    index: '02',
    label: 'The Motifs',
    title: 'Every motif hides a voice',
    intro:
      'Faces, horsemen and flowers — every frame of the film is born from the motifs of a Safavid pictorial carpet, brought to life in motion.',
    scroll: 'Keep scrolling',
    chapter: 'Chapter',
    items: [
      { img: 'prince' as ImgKey, title: 'The Horseman', desc: 'A rider emerges from the crimson field, with a child seated behind him.' },
      { img: 'lamp' as ImgKey, title: 'The Hanging Lamp', desc: 'Suspended beneath the floral arch, the engraved lamp glows above the scene.' },
      { img: 'tree' as ImgKey, title: 'The Flowering Trees', desc: 'Pale branches and tiny birds climb between the riders and columns.' },
      { img: 'horse' as ImgKey, title: 'The Decorated Horse', desc: 'A close look at the vividly woven horse and its patterned bridle.' },
      { img: 'shirley' as ImgKey, title: 'Anthony Shirley', desc: 'Beneath the second arch, the traveler appears in blue with a feathered hat.' },
    ],
    endTitle: 'Now, watch them come alive.',
    endCta: 'Play the film',
  },
  film: {
    index: '03',
    label: 'The Film',
    title: 'Watch the film',
    desc: 'A short animation in vertical format, made for the screen in your hand. Turn the sound on and let the carpet speak.',
    headphones: 'Best experienced with sound on',
    meta: {
      format: 'Format',
      formatValue: 'Vertical 9:16',
      duration: 'Duration',
      sound: 'Sound',
      soundValue: 'Original sound design',
      platform: 'Platform',
      platformValue: 'Instagram Reels',
    },
    modeSite: 'Website player',
    modeInstagram: 'Instagram',
    play: 'Play',
    pause: 'Pause',
    mute: 'Mute',
    unmute: 'Unmute',
    fullscreen: 'Full screen',
    playFilm: 'Play film',
    loading: 'Loading film…',
    fromInstagram: 'Streaming from Instagram',
    scrollHint: 'Scroll inside the phone',
    openInstagram: 'Watch on Instagram',
    viewBehance: 'View on Behance',
    team: 'Team',
  },
  credits: {
    index: '04',
    label: 'Credits',
    title: 'The hands behind the weave',
    instagram: 'Instagram',
  },
  behance: {
    title: 'Full case study on Behance',
    desc: 'Explore the frames, process and details of the project on Behance.',
    cta: 'Open on Behance',
  },
  footer: {
    big: 'If carpets could speak…',
    sub: 'Follow the next tales on Instagram',
    follow: 'Follow on Instagram',
    watchReel: 'Watch the reel',
    backTop: 'Back to top',
    rights: 'All rights reserved.',
    kit: 'Behance Kit',
    madeWith: 'Woven with light, motion and sound.',
  },
  kit: {
    title: 'Behance Kit',
    subtitle:
      'Everything you need to publish this project on Behance — ready-made images in official Behance sizes, plus an embed code for the Instagram reel.',
    back: 'Back to website',
    stepsTitle: 'How to publish',
    steps: [
      'Download the cover (808×632) and the project images (1400px wide) one by one — or all together as a ZIP.',
      'On Behance click “Create a Project” and upload the images in order (01, 02, 03…).',
      'Add the film: upload your vertical MP4 with the Video module (Behance limits uploaded videos to 1280px), or use “Embed Media” with the Instagram code below.',
      'Set the cover, add your teammates as co-owners, write tags (Persian Carpet, Animation, Safavid…) and link this website and Instagram in the description.',
    ],
    quality: 'Export quality',
    q1: '1× · Standard',
    q2: '2× · Retina',
    download: 'Download PNG',
    downloading: 'Rendering…',
    downloadAll: 'Download all (ZIP)',
    preparing: 'Preparing ZIP…',
    embedTitle: 'Embed the reel on Behance',
    embedDesc: 'Behance only accepts iframe embed codes. Copy this code and paste it into Project Editor → Embed Media.',
    embedInput: 'Instagram post / reel link',
    embedHeight: 'Height',
    copy: 'Copy code',
    copied: 'Copied!',
    invalid:
      'No post ID found in this link. Use a link like instagram.com/reel/XXXX/ (open “share” links in the browser first and copy the final address).',
    panels: {
      cover: 'Project cover',
      key: 'Key visual',
      story: 'Story',
      motifs: 'Motifs',
      film: 'Vertical film',
      credits: 'Credits',
      thanks: 'Thank you',
    },
    size: 'Size',
    tip: 'Tip: Behance displays covers at 202×158 — keep the title readable at small sizes.',
    error: 'Export failed. Please try again (Chrome gives the best results).',
  },
}

export type Dict = typeof en

const fa: Dict = {
  meta: { title: 'قالی هزار داستان — انیمیشن کوتاه' },
  nav: { story: 'داستان', motifs: 'نقش‌ها', film: 'فیلم', credits: 'عوامل', watch: 'تماشا', menu: 'منو', close: 'بستن' },
  common: { instagram: 'اینستاگرام', behance: 'بهنس', brand: 'قالی هزار داستان' },
  preloader: { weaving: 'در حال بافتن هزار داستان', tales: 'داستان' },
  hero: {
    eyebrow: 'انیمیشن کوتاه · تیزر عمودی',
    title1: 'قالیِ',
    title2: 'هزار داستان',
    watch: 'تماشای فیلم',
    instagram: 'مشاهده در اینستاگرام',
    scroll: 'برای گشودن داستان اسکرول کنید',
  },
  team: [
    { role: 'کارگردان', name: 'خشایار محمودآبادی', img: 'shirley' },
    { role: 'طراحی صدا', name: 'امین بهرامی', img: 'lamp' },
    { role: 'تولید تصویر و انیمیشن', name: 'رضا خوشنود', img: 'prince' },
  ],
  marquee: ['قالی هزار داستان', 'اگر فرش‌ها سخن می‌گفتند', 'ایران صفوی', 'انیمیشن کوتاه', 'تیزر عمودی'],
  story: {
    index: '۰۱',
    label: 'داستان',
    title: 'اگر فرش‌ها می‌توانستند سخن بگویند…',
    statement:
      'اگر به این فرش فقط به چشم یک اثر تزئینی نگاه کنید، مهم‌ترین بخش آن را از دست داده‌اید. هر چهره، هر سوارکار و هر گل در تار و پود این فرش، بخشی از یک روایت تاریخی را پنهان کرده است.',
    p1: '«قالی هزار داستان» انیمیشن کوتاهی در قالب عمودی است؛ تلاشی برای شنیدن صدای شخصیت‌هایی که قرن‌ها در سکوت زندگی کرده‌اند.',
    p2: 'از میان زمزمه‌های نقش‌ها، داستان به آنتونی شرلی می‌رسد؛ جهانگرد و دیپلماتی که چهارصد سال پیش به ایران صفوی آمد و بخشی از تاریخ این سرزمین شد.',
    quote: 'اگر فرش‌ها می‌توانستند سخن بگویند، شاید چنین داستانی روایت می‌کردند.',
    imageCaption: 'نمای کامل قالی اصلی؛ از حاشیه‌های پرنقش تا چهره‌ی پایانی.',
    specs: [
      { label: 'قالب', value: 'عمودی · ۹:۱۶' },
      { label: 'ژانر', value: 'انیمیشن کوتاه' },
      { label: 'دوره', value: 'ایران صفوی' },
      { label: 'پلتفرم', value: 'ریلز اینستاگرام' },
    ],
  },
  motifs: {
    index: '۰۲',
    label: 'نقش‌ها',
    title: 'هر نقش، صدایی پنهان دارد',
    intro:
      'چهره‌ها، سوارکاران و گل‌ها؛ هر قاب از این فیلم از دل نقش‌های یک قالی تصویری صفوی زاده شده و در حرکت جان گرفته است.',
    scroll: 'ادامه دهید',
    chapter: 'فصل',
    items: [
      { img: 'prince', title: 'سوارکار', desc: 'سوارکاری با کودکی در پشت سر، از دل زمینه‌ی سرخ قالی پدیدار می‌شود.' },
      { img: 'lamp', title: 'قندیل آویخته', desc: 'قندیل نقش‌بسته زیر طاق گل‌دار، بر صحنه‌ی قالی نور می‌اندازد.' },
      { img: 'tree', title: 'درختان گل‌دار', desc: 'شاخه‌های روشن و پرندگان کوچک میان سواران و ستون‌ها قد می‌کشند.' },
      { img: 'horse', title: 'اسب آراسته', desc: 'نگاهی نزدیک به اسب بافته‌شده و افسار پرنقش آن.' },
      { img: 'shirley', title: 'آنتونی شرلی', desc: 'زیر طاق دوم، جهانگرد با جامه‌ی آبی و کلاه پردار نمایان می‌شود.' },
    ],
    endTitle: 'حالا جان گرفتنشان را تماشا کنید.',
    endCta: 'پخش فیلم',
  },
  film: {
    index: '۰۳',
    label: 'فیلم',
    title: 'تماشای فیلم',
    desc: 'انیمیشنی کوتاه در قالب عمودی، ساخته‌شده برای صفحه‌ای که در دست دارید. صدا را روشن کنید و بگذارید فرش سخن بگوید.',
    headphones: 'با صدای روشن، تجربه‌ی بهتری دارید',
    meta: {
      format: 'قالب',
      formatValue: 'عمودی ۹:۱۶',
      duration: 'مدت',
      sound: 'صدا',
      soundValue: 'طراحی صدای اختصاصی',
      platform: 'پلتفرم',
      platformValue: 'ریلز اینستاگرام',
    },
    modeSite: 'پخش‌کننده سایت',
    modeInstagram: 'اینستاگرام',
    play: 'پخش',
    pause: 'توقف',
    mute: 'بی‌صدا',
    unmute: 'صدادار',
    fullscreen: 'تمام‌صفحه',
    playFilm: 'پخش فیلم',
    loading: 'در حال بارگذاری فیلم…',
    fromInstagram: 'پخش مستقیم از اینستاگرام',
    scrollHint: 'داخل گوشی اسکرول کنید',
    openInstagram: 'تماشا در اینستاگرام',
    viewBehance: 'مشاهده در بهنس',
    team: 'عوامل',
  },
  credits: {
    index: '۰۴',
    label: 'عوامل',
    title: 'دست‌هایی که این قالی را بافتند',
    instagram: 'اینستاگرام',
  },
  behance: {
    title: 'مطالعه‌ی کامل پروژه در بهنس',
    desc: 'قاب‌ها، فرایند ساخت و جزئیات پروژه را در بهنس ببینید.',
    cta: 'مشاهده در بهنس',
  },
  footer: {
    big: 'اگر فرش‌ها می‌توانستند سخن بگویند…',
    sub: 'داستان‌های بعدی را در اینستاگرام دنبال کنید',
    follow: 'دنبال کردن در اینستاگرام',
    watchReel: 'تماشای ریل',
    backTop: 'بازگشت به بالا',
    rights: 'تمامی حقوق محفوظ است.',
    kit: 'کیت بهنس',
    madeWith: 'بافته‌شده با نور، حرکت و صدا.',
  },
  kit: {
    title: 'کیت بهنس',
    subtitle:
      'هر آنچه برای انتشار این پروژه در بهنس لازم دارید؛ تصاویر آماده در ابعاد استاندارد بهنس به همراه کد Embed ریل اینستاگرام.',
    back: 'بازگشت به سایت',
    stepsTitle: 'مراحل انتشار',
    steps: [
      'کاور (۸۰۸×۶۳۲) و تصاویر پروژه (عرض ۱۴۰۰ پیکسل) را تک‌به‌تک یا یکجا به‌صورت ZIP دانلود کنید.',
      'در بهنس روی «Create a Project» بزنید و تصاویر را به‌ترتیب (۰۱، ۰۲، ۰۳…) آپلود کنید.',
      'فیلم را اضافه کنید: فایل MP4 عمودی را با ماژول Video آپلود کنید (بهنس عرض ویدیوی آپلودی را به ۱۲۸۰ پیکسل محدود می‌کند) یا با «Embed Media» کد اینستاگرام پایین صفحه را قرار دهید.',
      'کاور را تنظیم کنید، همکاران را به‌عنوان Co-owner اضافه کنید، تگ‌ها (Persian Carpet، Animation، Safavid و…) را بنویسید و لینک این سایت و اینستاگرام را در توضیحات بگذارید.',
    ],
    quality: 'کیفیت خروجی',
    q1: '۱× · استاندارد',
    q2: '۲× · رتینا',
    download: 'دانلود PNG',
    downloading: 'در حال ساخت…',
    downloadAll: 'دانلود همه (ZIP)',
    preparing: 'در حال آماده‌سازی ZIP…',
    embedTitle: 'قرار دادن ریل در بهنس',
    embedDesc: 'بهنس فقط کد iframe را می‌پذیرد. این کد را کپی کنید و در ویرایشگر پروژه ← Embed Media جای‌گذاری کنید.',
    embedInput: 'لینک پست یا ریل اینستاگرام',
    embedHeight: 'ارتفاع',
    copy: 'کپی کد',
    copied: 'کپی شد!',
    invalid:
      'شناسه‌ی پست در این لینک پیدا نشد. لینکی مثل instagram.com/reel/XXXX/ وارد کنید (لینک‌های share را ابتدا در مرورگر باز کنید و آدرس نهایی را کپی کنید).',
    panels: {
      cover: 'کاور پروژه',
      key: 'تصویر اصلی',
      story: 'داستان',
      motifs: 'نقش‌ها',
      film: 'فیلم عمودی',
      credits: 'عوامل',
      thanks: 'سپاس',
    },
    size: 'ابعاد',
    tip: 'نکته: بهنس کاور را در اندازه‌ی ۲۰۲×۱۵۸ نمایش می‌دهد؛ عنوان باید در اندازه‌ی کوچک هم خوانا باشد.',
    error: 'ساخت تصویر ناموفق بود. دوباره تلاش کنید (مرورگر کروم بهترین نتیجه را می‌دهد).',
  },
}

export const dict: Record<Lang, Dict> = { en, fa }

interface I18nValue {
  lang: Lang
  dir: 'ltr' | 'rtl'
  isFa: boolean
  t: Dict
  switchLang: (next: Lang) => void
  toggleLang: () => void
}

const I18nContext = createContext<I18nValue | null>(null)

function readInitialLang(): Lang {
  try {
    const param = new URLSearchParams(window.location.search).get('lang')
    if (param === 'fa' || param === 'en') return param
    const stored = window.localStorage.getItem('ctt-lang')
    if (stored === 'fa' || stored === 'en') return stored
  } catch {
    /* storage might be unavailable */
  }
  return navigator.language?.toLowerCase().startsWith('fa') ? 'fa' : 'en'
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(readInitialLang)
  const [pending, setPending] = useState<Lang | null>(null)
  const timers = useRef<number[]>([])

  useEffect(() => {
    const root = document.documentElement
    root.lang = lang
    root.dir = lang === 'fa' ? 'rtl' : 'ltr'
    document.title = dict[lang].meta.title
    try {
      window.localStorage.setItem('ctt-lang', lang)
    } catch {
      /* ignore */
    }
  }, [lang])

  useEffect(() => {
    const list = timers.current
    return () => list.forEach((id) => window.clearTimeout(id))
  }, [])

  const switchLang = useCallback(
    (next: Lang) => {
      if (next === lang || pending) return
      setPending(next)
      timers.current.push(window.setTimeout(() => setLang(next), 640))
      timers.current.push(window.setTimeout(() => setPending(null), 820))
    },
    [lang, pending],
  )

  const value = useMemo<I18nValue>(
    () => ({
      lang,
      dir: lang === 'fa' ? 'rtl' : 'ltr',
      isFa: lang === 'fa',
      t: dict[lang],
      switchLang,
      toggleLang: () => switchLang(lang === 'fa' ? 'en' : 'fa'),
    }),
    [lang, switchLang],
  )

  return (
    <I18nContext.Provider value={value}>
      {children}
      <LangOverlay pending={pending} />
    </I18nContext.Provider>
  )
}

function LangOverlay({ pending }: { pending: Lang | null }) {
  const strips = 7
  return (
    <AnimatePresence>
      {pending && (
        <motion.div
          key="lang-overlay"
          className="pointer-events-auto fixed inset-0 z-[150] flex"
          initial="hidden"
          animate="show"
          exit="exit"
        >
          {Array.from({ length: strips }).map((_, i) => (
            <motion.div
              key={i}
              className="h-full flex-1 bg-[#0d0c0b]"
              style={{ boxShadow: 'inset -1px 0 0 rgba(212,162,76,0.12)' }}
              variants={{
                hidden: { scaleY: 0, originY: 0 },
                show: { scaleY: 1, originY: 0, transition: { duration: 0.46, delay: i * 0.035, ease: EASE_IN_OUT } },
                exit: { scaleY: 0, originY: 1, transition: { duration: 0.55, delay: i * 0.035, ease: EASE_IN_OUT } },
              }}
            />
          ))}
          <motion.div
            className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-ivory"
            variants={{
              hidden: { opacity: 0, y: 12 },
              show: { opacity: 1, y: 0, transition: { delay: 0.28, duration: 0.3 } },
              exit: { opacity: 0, y: -12, transition: { duration: 0.18 } },
            }}
          >
            {pending === 'fa' ? (
              <span className="font-nastaliq text-5xl leading-[2] text-gold-light" dir="rtl">
                فارسی
              </span>
            ) : (
              <span className="font-en-display text-5xl italic text-gold-light">English</span>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export function useI18n() {
  const ctx = useContext(I18nContext)
  if (!ctx) throw new Error('useI18n must be used inside I18nProvider')
  return ctx
}
