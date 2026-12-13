import type { ReactNode } from 'react'
import { CalligraphyLogo } from '@/components/Calligraphy'
import { PhoneFrame } from '@/components/PhoneFrame'
import { ArchOutline, CarpetBorder, EightStar, PlayCircleMark, Rosette } from '@/components/ornaments'
import { IMG, SITE } from '@/config'
import { dict } from '@/i18n'
import { pad2 } from '@/lib/motion'
import { cn } from '@/utils/cn'

/* Static, bilingual compositions designed at exact Behance pixel sizes.
   They avoid backdrop-filter / blend modes so they export cleanly. */

const en = dict.en
const fa = dict.fa

function IgMark({ className, size = 'md' }: { className?: string; size?: 'sm' | 'md' }) {
  return (
    <div className={cn('flex items-center text-ivory', size === 'sm' ? 'gap-2.5' : 'gap-3', className)}>
      <PlayCircleMark className={size === 'sm' ? 'h-8 w-8' : 'h-11 w-11'} />
      <div className="font-en leading-tight">
        <div className={cn('font-semibold', size === 'sm' ? 'text-[11px]' : 'text-[15px]')}>Instagram</div>
        <div className={cn('text-ivory/60', size === 'sm' ? 'text-[10px]' : 'text-[14px]')}>{SITE.instagram.handle}</div>
      </div>
    </div>
  )
}

function PanelStrip({ imgs, className, gap = 5 }: { imgs: string[]; className?: string; gap?: number }) {
  return (
    <div className={cn('absolute flex', className)} style={{ gap }}>
      {imgs.map((src, i) => (
        <div key={i} className="relative flex-1 overflow-hidden">
          <img src={src} alt="" className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0 bg-linear-to-b from-black/35 via-transparent to-black/55" />
        </div>
      ))}
    </div>
  )
}

function StaticPhone({ src, className }: { src: string; className?: string }) {
  return (
    <PhoneFrame className={className}>
      <img src={src} alt="" className="absolute inset-0 h-full w-full object-cover" />
    </PhoneFrame>
  )
}

function CallCard({ className }: { className?: string }) {
  return (
    <div className={cn('relative overflow-hidden rounded-[22px] border border-white/15 bg-[#2a2a2e]/90 p-2 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.9)]', className)}>
      <img src={IMG.floral} alt="" className="absolute inset-0 h-full w-full object-cover opacity-[0.12]" />
      <CalligraphyLogo className="relative" animated={false} />
    </div>
  )
}

function Label({ n, enText, faText, center = false }: { n: string; enText: string; faText: string; center?: boolean }) {
  return (
    <div className={cn('flex items-center gap-4 text-gold', center && 'justify-center')}>
      <span className="font-en-display text-[22px]">{n}</span>
      <span className="h-px w-14 bg-gold/60" />
      <span className="font-en text-[13px] uppercase tracking-[0.35em]">{enText}</span>
      <span className="text-gold/40">|</span>
      <span dir="rtl" className="font-fa text-[17px]">
        {faText}
      </span>
    </div>
  )
}

function Floor({ top, spotX = '62%' }: { top: number; spotX?: string }) {
  return (
    <>
      <div
        className="absolute inset-x-0 bottom-0"
        style={{
          top,
          background: `radial-gradient(44% 70% at ${spotX} 0%, rgba(255,255,255,0.14), rgba(255,255,255,0.03) 45%, transparent 72%), linear-gradient(#1a1a1c,#0e0e0f 55%,#0a0a0b)`,
        }}
      />
      <div className="absolute inset-x-0 h-px bg-linear-to-r from-transparent via-white/25 to-transparent" style={{ top }} />
    </>
  )
}

function Shell({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn('relative h-full w-full overflow-hidden bg-ink font-en text-ivory', className)}>{children}</div>
}

/* ------------------------------------------------------------------ */

export function CoverPanel() {
  return (
    <Shell>
      <PanelStrip imgs={[IMG.prince, IMG.lamp, IMG.tree, IMG.horse, IMG.shirley]} className="inset-x-0 top-[60px] h-[330px]" gap={4} />
      <div
        className="absolute inset-0"
        style={{ background: 'linear-gradient(to right, rgba(10,10,11,0.97) 0%, rgba(10,10,11,0.82) 30%, rgba(10,10,11,0.2) 52%, rgba(10,10,11,0) 64%)' }}
      />
      <div className="absolute inset-x-0 top-0 h-[90px] bg-linear-to-b from-ink to-transparent" />
      <Floor top={390} spotX="74%" />
      <div className="absolute left-[478px] top-[34px]">
        <StaticPhone src={IMG.poster} className="w-[240px]" />
      </div>
      <div className="absolute left-[488px] top-[548px] h-8 w-[220px] rounded-[50%] bg-black/80 blur-xl" />
      <IgMark size="sm" className="absolute left-[30px] top-[24px]" />
      <div className="absolute left-[34px] top-[110px] w-[400px]">
        <div className="text-[34px] font-extrabold uppercase leading-[0.98] tracking-[-0.02em]">The Carpet of</div>
        <div className="font-en-display text-[42px] italic leading-[1.05] text-gold-light">A Thousand Tales</div>
        <div className="mt-3 text-[10px] uppercase tracking-[0.32em] text-ivory/60">Short Animation · Vertical Teaser</div>
      </div>
      <CallCard className="absolute bottom-[30px] left-[26px] w-[340px]" />
    </Shell>
  )
}

export function KeyVisualPanel() {
  return (
    <Shell>
      <PanelStrip imgs={[IMG.prince, IMG.lamp, IMG.tree, IMG.face, IMG.horse, IMG.shirley]} className="inset-x-0 top-[110px] h-[530px]" />
      <div
        className="absolute inset-0"
        style={{ background: 'linear-gradient(to right, rgba(10,10,11,0.97) 0%, rgba(10,10,11,0.85) 25%, rgba(10,10,11,0.3) 46%, rgba(10,10,11,0) 60%)' }}
      />
      <div className="absolute inset-x-0 top-0 h-[150px] bg-linear-to-b from-ink to-transparent" />
      <Floor top={640} />
      <div className="absolute left-[690px] top-[70px]">
        <StaticPhone src={IMG.poster} className="w-[350px]" />
      </div>
      <div className="absolute left-[705px] top-[838px] h-10 w-[320px] rounded-[50%] bg-black/85 blur-2xl" />
      <IgMark className="absolute left-[48px] top-[40px]" />
      <div className="absolute left-[56px] top-[190px] w-[520px]">
        <div className="text-[12px] uppercase tracking-[0.32em] text-gold">Short Animation · Vertical Teaser</div>
        <div className="mt-5 text-[60px] font-extrabold uppercase leading-[0.95] tracking-[-0.02em]">The Carpet of</div>
        <div className="font-en-display text-[74px] italic leading-[1.02] text-gold-light">A Thousand Tales</div>
        <div className="mt-8 space-y-3.5">
          {en.team.map((m) => (
            <div key={m.role} className="border-l border-gold/50 pl-4">
              <div className="text-[14px] font-semibold">{m.role}</div>
              <div className="text-[14px] text-ivory/60">{m.name}</div>
            </div>
          ))}
        </div>
      </div>
      <CallCard className="absolute bottom-[50px] left-[44px] w-[470px]" />
      <div className="absolute bottom-[56px] right-[60px] text-right">
        <div dir="rtl" className="font-fa text-[20px] font-bold text-ivory/80">
          اگر فرش‌ها می‌توانستند سخن بگویند…
        </div>
        <div className="mt-1 font-en-display text-[20px] italic text-ivory/50">If carpets could speak…</div>
      </div>
    </Shell>
  )
}

export function StoryPanel() {
  return (
    <Shell className="bg-[#0d0c0b]">
      <div className="absolute -right-[260px] -top-[160px] h-[900px] w-[900px] text-gold/[0.08]">
        <Rosette className="h-full w-full" />
      </div>
      <div className="absolute left-[90px] top-[90px] w-[690px]">
        <Label n="01" enText="The Story" faText="داستان" />
        <div className="mt-8 font-en-display text-[78px] italic leading-[1]">If carpets could speak…</div>
        <div dir="rtl" className="mt-3 text-right font-fa text-[38px] font-extrabold leading-[1.6] text-ivory/90">
          {fa.story.title}
        </div>
        <p className="mt-7 text-[19px] leading-[1.65] text-ivory/75">{en.story.statement}</p>
        <p dir="rtl" className="mt-6 text-right font-fa text-[18px] leading-[2.05] text-ivory/65">
          {fa.story.statement}
        </p>
        <div className="mt-9 border-l-2 border-gold pl-6 font-en-display text-[27px] italic leading-snug text-gold-light">“{en.story.quote}”</div>
      </div>
      <div className="absolute right-[125px] top-[85px] h-[780px] w-[440px]">
        <img src={IMG.carpet} alt="The original carpet" className="h-full w-full object-contain" />
        <div className="mt-2 text-center font-en-display text-[19px] italic text-ivory/60">The original carpet · قالی اصلی</div>
      </div>
    </Shell>
  )
}

export function MotifsPanel() {
  return (
    <Shell>
      <div className="absolute inset-0 bg-[radial-gradient(60%_50%_at_50%_48%,rgba(143,29,29,0.24),transparent)]" />
      <div className="absolute inset-x-0 top-[86px] text-center">
        <Label center n="02" enText="The Motifs" faText="نقش‌ها" />
        <div className="mt-7 font-en-display text-[70px] italic leading-none">Every motif hides a voice</div>
        <div dir="rtl" className="mt-4 font-fa text-[34px] font-extrabold text-ivory/85">
          {fa.motifs.title}
        </div>
      </div>
      <div className="absolute left-[80px] right-[80px] top-[390px] flex gap-[30px]">
        {en.motifs.items.map((it, i) => (
          <div key={it.img} className="flex-1 text-center">
            <div className="relative h-[470px]">
              <div className="arch-mask absolute inset-0 overflow-hidden bg-ink-3">
                <img src={IMG[it.img]} alt="" className="h-full w-full object-cover" />
                <div className="absolute inset-0 bg-linear-to-t from-black/80 via-transparent to-transparent" />
              </div>
              <ArchOutline className="absolute -left-[8px] -top-[8px] h-[486px] w-[calc(100%+16px)] text-gold/55" />
              <div className="absolute inset-x-0 bottom-5 font-en-display text-[50px] italic leading-none text-ivory">{pad2(i + 1)}</div>
            </div>
            <div className="mt-6 font-en-display text-[29px] leading-[1.1]">{it.title}</div>
            <div dir="rtl" className="mt-2 font-fa text-[19px] font-bold text-gold-light">
              {fa.motifs.items[i].title}
            </div>
            <p className="mt-3 text-[13.5px] leading-relaxed text-ivory/55">{it.desc}</p>
          </div>
        ))}
      </div>
      <CarpetBorder className="absolute inset-x-0 bottom-0" />
    </Shell>
  )
}

export function FilmPanel() {
  return (
    <Shell>
      <img src={IMG.medallion} alt="" className="mask-radial absolute left-[50px] top-[20px] h-[1200px] w-[1300px] object-cover opacity-[0.15]" />
      <div className="absolute left-[200px] top-[130px] h-[1000px] w-[1000px] text-gold/[0.1]">
        <Rosette className="h-full w-full" />
      </div>
      <div className="absolute inset-x-0 top-0 h-[700px]" style={{ background: 'radial-gradient(40% 60% at 50% 0%, rgba(241,215,156,0.16), transparent 70%)' }} />
      <div className="absolute inset-x-0 top-[70px] text-center">
        <Label center n="03" enText="Vertical Film · 9:16" faText="فیلم عمودی" />
      </div>
      <div className="absolute left-[200px] top-[300px]" style={{ transform: 'rotate(-7deg)' }}>
        <StaticPhone src={IMG.tree} className="w-[300px]" />
      </div>
      <div className="absolute left-[900px] top-[300px]" style={{ transform: 'rotate(7deg)' }}>
        <StaticPhone src={IMG.shirley} className="w-[300px]" />
      </div>
      <div className="absolute left-[515px] top-[160px]">
        <StaticPhone src={IMG.poster} className="w-[370px]" />
      </div>
      <div className="absolute left-[545px] top-[968px] h-10 w-[310px] rounded-[50%] bg-black/85 blur-2xl" />
      <div className="absolute inset-x-0 bottom-[56px] flex flex-col items-center">
        <IgMark />
        <div className="mt-4 text-[13px] uppercase tracking-[0.35em] text-ivory/50">instagram.com/reel/DZS5T6Fst9l</div>
      </div>
    </Shell>
  )
}

export function CreditsPanel() {
  return (
    <Shell className="bg-[#0d0c0b]">
      <div className="absolute inset-0 bg-[radial-gradient(50%_60%_at_0%_100%,rgba(143,29,29,0.28),transparent)]" />
      <div className="absolute left-[90px] top-[80px]">
        <Label n="04" enText="Credits" faText="عوامل" />
      </div>
      <div className="absolute left-[90px] right-[90px] top-[170px]">
        {en.team.map((m, i) => (
          <div key={m.role} className="grid grid-cols-[80px_1fr_1fr] items-center border-t border-white/12 py-8">
            <div className="font-en-display text-[24px] text-gold">{pad2(i + 1)}</div>
            <div>
              <div className="text-[13px] uppercase tracking-[0.28em] text-ivory/50">{m.role}</div>
              <div className="mt-2 font-en-display text-[52px] leading-none">{m.name}</div>
            </div>
            <div dir="rtl" className="text-right font-fa">
              <div className="text-[16px] text-ivory/50">{fa.team[i].role}</div>
              <div className="mt-1 text-[38px] font-extrabold leading-tight text-ivory/90">{fa.team[i].name}</div>
            </div>
          </div>
        ))}
        <div className="border-t border-white/12" />
      </div>
      <div className="absolute bottom-[50px] left-[90px] right-[90px] flex items-end justify-between">
        <IgMark />
        <div className="w-[270px]">
          <CalligraphyLogo animated={false} />
        </div>
      </div>
    </Shell>
  )
}

export function ThanksPanel() {
  return (
    <Shell>
      <PanelStrip imgs={[IMG.prince, IMG.lamp, IMG.tree, IMG.face, IMG.horse, IMG.shirley]} className="inset-0 opacity-30" />
      <div className="absolute inset-0 bg-[radial-gradient(55%_75%_at_50%_50%,rgba(10,10,11,0.55),rgba(10,10,11,0.97))]" />
      <CarpetBorder className="absolute inset-x-0 top-0" />
      <CarpetBorder className="absolute inset-x-0 bottom-0" />
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        <EightStar className="h-6 w-6 text-gold" />
        <div className="w-[440px]">
          <CalligraphyLogo animated={false} />
        </div>
        <div className="text-[13px] uppercase tracking-[0.5em] text-ivory/60">The Carpet of a Thousand Tales</div>
        <div className="mt-8 font-en-display text-[46px] italic leading-none text-gold-light">Thank you for watching</div>
        <div dir="rtl" className="mt-3 font-fa text-[26px] font-bold text-ivory/80">
          سپاس از تماشای شما
        </div>
        <IgMark className="mt-8" />
      </div>
    </Shell>
  )
}
