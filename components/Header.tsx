'use client'

import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'
import { LANGS, type Dict, type Lang } from '@/lib/i18n'
import { Logo } from './ui'

export default function Header({ lang, t }: { lang: Lang; t: Dict['nav'] }) {
  const pathname = usePathname() || `/${lang}`
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  useEffect(() => { setOpen(false) }, [pathname])
  useEffect(() => { document.body.style.overflow = open ? 'hidden' : '' }, [open])

  const rest = pathname.replace(/^\/(uz|ru|en)/, '')
  const links = [
    { href: `/${lang}#investors`, label: t.investors },
    { href: `/${lang}#companies`, label: t.companies },
    { href: `/${lang}/services`, label: t.services },
    { href: `/${lang}/about`, label: t.about },
    { href: `/${lang}/team`, label: t.team },
  ]
  const isActive = (href: string) => !href.includes('#') && pathname.startsWith(href)

  return (
    <>
      <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${scrolled || open ? 'bg-navy/92 shadow-[0_1px_0_rgba(246,243,236,.08)] backdrop-blur-xl' : 'bg-transparent'}`}>
        <div className={`mx-auto flex max-w-[1320px] items-center justify-between px-6 transition-all duration-500 lg:px-10 ${scrolled ? 'py-4' : 'py-6'}`}>
          <a href={`/${lang}`} aria-label="Exordium Financial Gate" className="relative z-10 flex items-center">
            <Logo light className={scrolled ? 'h-8 lg:h-9' : 'h-9 lg:h-10'} />
          </a>
          <nav aria-label="Main" className="hidden items-center gap-8 whitespace-nowrap text-[13px] font-medium tracking-wide text-paper/75 xl:flex">
            {links.map((l) => (
              <a key={l.href} href={l.href} className={`relative py-1 transition hover:text-gold-2 ${isActive(l.href) ? 'text-gold-2' : ''}`}>
                {l.label}
                {isActive(l.href) && <span className="absolute inset-x-0 -bottom-1 h-px bg-gold" />}
              </a>
            ))}
          </nav>
          <div className="relative z-10 flex items-center gap-4">
            <div className="hidden items-center gap-1 text-[11px] font-semibold tracking-[0.18em] sm:flex">
              {LANGS.map((l) => (
                <a key={l} href={`/${l}${rest}`} hrefLang={l} aria-current={l === lang ? 'true' : undefined}
                  className={`rounded-full px-2.5 py-1.5 transition ${l === lang ? 'bg-paper/10 text-gold-2' : 'text-paper/50 hover:text-paper'}`}>
                  {l.toUpperCase()}
                </a>
              ))}
            </div>
            <a href={`/${lang}#contact`} className="hidden rounded-full border border-gold/60 px-5 py-2.5 text-[12px] font-semibold uppercase tracking-[0.16em] text-gold-2 transition hover:bg-gold hover:text-navy md:inline-block">
              {t.contact}
            </a>
            <button onClick={() => setOpen(!open)} aria-expanded={open} aria-label={open ? t.close : t.menu}
              className="grid h-11 w-11 place-items-center rounded-full border border-paper/20 text-paper xl:hidden">
              <span className="relative block h-3 w-4">
                <span className={`absolute left-0 top-0 h-px w-4 bg-current transition ${open ? 'top-1.5 rotate-45' : ''}`} />
                <span className={`absolute left-0 top-1.5 h-px w-4 bg-current transition ${open ? 'opacity-0' : ''}`} />
                <span className={`absolute left-0 top-3 h-px w-4 bg-current transition ${open ? 'top-1.5 -rotate-45' : ''}`} />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* mobile menu */}
      <div className={`fixed inset-0 z-40 bg-navy text-paper transition-all duration-500 xl:hidden ${open ? 'visible opacity-100' : 'invisible opacity-0'}`}>
        <div className="flex h-full flex-col px-6 pb-10 pt-28">
          <nav aria-label="Mobile" className="flex flex-col">
            {links.map((l, i) => (
              <a key={l.href} href={l.href} onClick={() => setOpen(false)}
                className="flex items-baseline gap-5 border-b border-paper/10 py-5 font-display text-4xl"
                style={{ transition: 'transform .6s, opacity .6s', transitionDelay: `${open ? 80 + i * 50 : 0}ms`, transform: open ? 'none' : 'translateY(12px)', opacity: open ? 1 : 0 }}>
                <span className="font-sans text-xs text-gold-2">0{i + 1}</span>{l.label}
              </a>
            ))}
          </nav>
          <div className="mt-auto flex items-center justify-between">
            <div className="flex gap-2 text-xs font-semibold tracking-[0.18em]">
              {LANGS.map((l) => (
                <a key={l} href={`/${l}${rest}`} className={`rounded-full border px-4 py-2 ${l === lang ? 'border-gold text-gold-2' : 'border-paper/15 text-paper/60'}`}>{l.toUpperCase()}</a>
              ))}
            </div>
            <a href={`/${lang}#contact`} onClick={() => setOpen(false)} className="rounded-full bg-gold px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-navy">{t.contact}</a>
          </div>
        </div>
      </div>
    </>
  )
}
