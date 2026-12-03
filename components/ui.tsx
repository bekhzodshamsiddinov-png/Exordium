import type { ReactNode } from 'react'
import { IMG, type Status } from '@/lib/i18n'

export function Eyebrow({ n, children, dark }: { n?: string; children: ReactNode; dark?: boolean }) {
  return (
    <p className={`flex items-center gap-4 text-[11px] font-semibold uppercase tracking-[0.32em] ${dark ? 'text-gold-2' : 'text-gold-3'}`}>
      {n && <span className="font-display text-base normal-case tracking-normal">{n}</span>}
      <span className={`h-px w-10 ${dark ? 'bg-gold' : 'bg-gold-3'}`} />
      {children}
    </p>
  )
}

export function Arrow({ className = '' }: { className?: string }) {
  return (
    <svg aria-hidden className={className} width="16" height="16" viewBox="0 0 16 16" fill="none">
      <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  )
}

export function InfoIcon() {
  return (
    <svg aria-hidden className="mt-0.5 shrink-0 text-gold-3" width="20" height="20" viewBox="0 0 20 20" fill="none">
      <circle cx="10" cy="10" r="8.5" stroke="currentColor" />
      <path d="M10 9v5M10 6.2v.1" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  )
}

export function StatusBadge({ s, label, dark }: { s: Status; label: string; dark?: boolean }) {
  const light = {
    live: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    dev: 'bg-amber-50 text-amber-700 border-amber-200',
    plan: 'bg-sand text-muted border-stone',
  }[s]
  const onDark = {
    live: 'bg-emerald-400/10 text-emerald-300 border-emerald-400/30',
    dev: 'bg-amber-400/10 text-amber-200 border-amber-400/30',
    plan: 'bg-paper/5 text-paper/60 border-paper/15',
  }[s]
  return (
    <span className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] ${dark ? onDark : light}`}>
      <span className={`h-1.5 w-1.5 rounded-full ${s === 'live' ? 'bg-emerald-400' : s === 'dev' ? 'bg-amber-400' : 'bg-current opacity-50'}`} />
      {label}
    </span>
  )
}

export function Logo({ light, className = 'h-9 lg:h-10' }: { light?: boolean; className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={IMG.logo} alt="Exordium Financial Gate" width={925} height={222} className={`w-auto ${className} ${light ? 'brightness-0 invert' : ''}`} />
  )
}

/** Title with one italic gold word: [before, accent, after] */
export function Accent({ parts, tone = 'gold-2' }: { parts: readonly string[]; tone?: 'gold-2' | 'gold-3' }) {
  const [a, b, c] = parts
  return (
    <>
      {a && <>{a} </>}
      <em className={`font-normal italic ${tone === 'gold-2' ? 'text-gold-2' : 'text-gold-3'}`}>{b}</em>
      {c && <> {c}</>}
    </>
  )
}

export function Container({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto max-w-[1320px] px-6 lg:px-10 ${className}`}>{children}</div>
}
