'use client'

import { useState, type FormEvent } from 'react'
import { CONTACT, type Dict, type Lang } from '@/lib/i18n'
import { Arrow } from './ui'

type State = 'idle' | 'sending' | 'ok' | 'error'

function formatPhone(raw: string) {
  let d = raw.replace(/\D/g, '')
  if (!d.startsWith('998')) d = '998' + d.replace(/^998?/, '')
  d = d.slice(0, 12)
  const p = [d.slice(0, 3), d.slice(3, 5), d.slice(5, 8), d.slice(8, 10), d.slice(10, 12)].filter(Boolean)
  return '+' + p.join(' ')
}

export default function ContactForm({ t, lang }: { t: Dict['contact']; lang: Lang }) {
  const [topic, setTopic] = useState<'corporate' | 'brokerage'>('corporate')
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [state, setState] = useState<State>('idle')
  const [err, setErr] = useState<{ name?: string; phone?: string }>({})

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const hp = (new FormData(e.currentTarget).get('company') as string) || ''
    const digits = phone.replace(/\D/g, '')
    const next = { name: name.trim().length < 2 ? t.errName : undefined, phone: digits.length !== 12 ? t.errPhone : undefined }
    setErr(next)
    if (next.name || next.phone) return
    setState('sending')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: name.trim(), phone: '+' + digits, topic, lang, company: hp }),
      })
      setState(res.ok ? 'ok' : 'error')
    } catch {
      setState('error')
    }
  }

  if (state === 'ok') {
    return (
      <div className="py-14 text-center" role="status">
        <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-gold text-2xl text-navy">✓</div>
        <p className="mt-6 font-display text-3xl">{t.okTitle}</p>
        <p className="mt-3 text-muted">{t.okText}</p>
        <button onClick={() => { setState('idle'); setName(''); setPhone('') }} className="mt-8 text-[12px] font-semibold uppercase tracking-[0.16em] text-gold-3 underline-offset-4 hover:underline">{t.again}</button>
      </div>
    )
  }

  return (
    <form onSubmit={submit} noValidate>
      <p className="font-display text-3xl">{t.formTitle}</p>
      <fieldset className="mt-6">
        <legend className="text-[11px] font-semibold uppercase tracking-[0.2em] text-muted">{t.topic}</legend>
        <div className="mt-3 grid grid-cols-2 gap-1 rounded-full bg-sand p-1">
          {(['corporate', 'brokerage'] as const).map((k) => (
            <button type="button" key={k} onClick={() => setTopic(k)} aria-pressed={topic === k}
              className={`rounded-full px-2 py-3 text-[13px] font-semibold transition ${topic === k ? 'bg-navy text-paper shadow' : 'text-muted hover:text-ink'}`}>
              {k === 'corporate' ? t.corporate : t.brokerage}
            </button>
          ))}
        </div>
        <p aria-live="polite" className="mt-3 min-h-[44px] text-[13px] leading-relaxed text-muted">{topic === 'corporate' ? t.corporateDetail : t.brokerageDetail}</p>
      </fieldset>

      <label className="mt-5 block">
        <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-muted">{t.name}</span>
        <input value={name} onChange={(e) => setName(e.target.value)} name="name" autoComplete="name" placeholder={t.namePh}
          aria-invalid={!!err.name} className="mt-2 w-full border-b border-stone bg-transparent py-3 text-lg outline-none transition placeholder:text-stone focus:border-gold" />
        {err.name && <span className="mt-1 block text-xs text-red-700">{err.name}</span>}
      </label>
      <label className="mt-6 block">
        <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-muted">{t.phoneLabel}</span>
        <input value={phone} onChange={(e) => setPhone(e.target.value ? formatPhone(e.target.value) : '')} onFocus={() => !phone && setPhone('+998 ')}
          name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder={t.phonePh}
          aria-invalid={!!err.phone} className="mt-2 w-full border-b border-stone bg-transparent py-3 text-lg outline-none transition placeholder:text-stone focus:border-gold" />
        {err.phone && <span className="mt-1 block text-xs text-red-700">{err.phone}</span>}
      </label>
      {/* honeypot */}
      <input name="company" tabIndex={-1} autoComplete="off" aria-hidden className="absolute -left-[9999px] h-0 w-0 opacity-0" />

      <button disabled={state === 'sending'} className="group mt-8 flex w-full items-center justify-center gap-3 rounded-full bg-navy py-4 text-[13px] font-semibold uppercase tracking-[0.14em] text-paper transition hover:bg-navy-3 disabled:opacity-60">
        {state === 'sending' ? t.sending : t.send} <Arrow className="transition group-hover:translate-x-1" />
      </button>
      {state === 'error' && (
        <p role="alert" className="mt-4 rounded-xl bg-red-50 p-3 text-sm text-red-800">
          {t.errSend} <a className="font-semibold underline" href={CONTACT.phoneHref}>{CONTACT.phone}</a>
        </p>
      )}
      <p className="mt-5 text-[12px] leading-relaxed text-muted">{t.consent}</p>
    </form>
  )
}
