import { CONTACT, IMG, type Dict, type Lang } from '@/lib/i18n'
import ContactForm from './ContactForm'
import { Accent, Eyebrow, Logo } from './ui'

export default function Contact({ t, lang, n = '06' }: { t: Dict; lang: Lang; n?: string }) {
  const c = t.contact
  const f = t.footer
  const nav = t.nav
  return (
    <section id="contact" className="px-3 pb-3 lg:px-6 lg:pb-6">
      <div className="grain relative overflow-hidden rounded-[28px] bg-navy text-paper">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={IMG.boardroom} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-25" />
        <div className="absolute inset-0 bg-gradient-to-br from-navy via-navy/90 to-navy/70" />

        <div className="relative mx-auto grid max-w-[1320px] gap-14 px-6 py-20 lg:grid-cols-12 lg:px-10 lg:py-28">
          <div className="reveal lg:col-span-6">
            <Eyebrow n={n} dark>{c.eyebrow}</Eyebrow>
            <h2 className="mt-6 font-display text-[46px] font-medium leading-[1] sm:text-[56px] lg:text-[76px]">
              <Accent parts={[c.title[0], c.title[1], '']} />.
            </h2>
            <p className="mt-8 max-w-md text-lg leading-relaxed text-paper/65">{c.text}</p>
            <dl className="mt-12 space-y-5">
              {[
                [c.phone, <a key="p" href={CONTACT.phoneHref} className="transition hover:text-gold-2">{CONTACT.phone}</a>],
                [c.email, <a key="e" href={`mailto:${CONTACT.email}`} className="transition hover:text-gold-2">{CONTACT.email}</a>],
                [c.address, c.addressValue],
                [c.hours, c.hoursValue],
              ].map(([k, v]) => (
                <div key={String(k)} className="grid grid-cols-[100px_1fr] gap-4 border-b border-paper/10 pb-5">
                  <dt className="text-[11px] uppercase tracking-[0.24em] text-gold-2">{k}</dt>
                  <dd className="text-paper/85">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="reveal lg:col-span-5 lg:col-start-8">
            <div className="relative rounded-2xl bg-paper p-7 text-ink shadow-2xl shadow-ink/40 sm:p-10">
              <ContactForm t={c} lang={lang} />
            </div>
          </div>
        </div>

        <footer className="relative border-t border-paper/10">
          <div className="mx-auto grid max-w-[1320px] gap-12 px-6 py-14 lg:grid-cols-12 lg:px-10">
            <div className="lg:col-span-4">
              <Logo light className="h-9" />
              <p className="mt-5 max-w-xs text-sm leading-relaxed text-paper/50">{f.tagline}</p>
              <div className="mt-6 space-y-1 text-sm text-paper/60">
                <a href={CONTACT.phoneHref} className="block hover:text-gold-2">{CONTACT.phone}</a>
                <a href={`mailto:${CONTACT.email}`} className="block hover:text-gold-2">{CONTACT.email}</a>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-8 text-sm lg:col-span-4">
              <ul className="space-y-3 text-paper/60">
                <li><a className="hover:text-gold-2" href={`/${lang}#investors`}>{nav.investors}</a></li>
                <li><a className="hover:text-gold-2" href={`/${lang}#companies`}>{nav.companies}</a></li>
                <li><a className="hover:text-gold-2" href={`/${lang}/services`}>{nav.services}</a></li>
                <li><a className="hover:text-gold-2" href={`/${lang}/about`}>{nav.about}</a></li>
                <li><a className="hover:text-gold-2" href={`/${lang}/team`}>{nav.team}</a></li>
              </ul>
              <ul className="space-y-3 text-paper/60">
                <li><a className="hover:text-gold-2" href={`/${lang}/privacy`}>{f.privacy}</a></li>
                <li><a className="hover:text-gold-2" href={`/${lang}/privacy#terms`}>{f.terms}</a></li>
                <li><a className="hover:text-gold-2" href={`/${lang}/privacy#disclosure`}>{f.disclosure}</a></li>
              </ul>
            </div>
            <div className="lg:col-span-4">
              <p className="text-[11px] uppercase tracking-[0.24em] text-gold-2">{f.legal}</p>
              <dl className="mt-4 space-y-2 text-[13px] leading-relaxed text-paper/45">
                <div><dt className="inline text-paper/70">{f.legalName}: </dt><dd className="inline">Lorem ipsum</dd></div>
                <div><dt className="inline text-paper/70">{f.license}: </dt><dd className="inline">№ Lorem ipsum dolor sit amet</dd></div>
                <div><dt className="inline text-paper/70">{f.tin}: </dt><dd className="inline">Lorem ipsum</dd></div>
              </dl>
              <p className="mt-4 text-[12px] leading-relaxed text-paper/35">{t.services.risk}</p>
            </div>
          </div>
          <div className="mx-auto flex max-w-[1320px] flex-col justify-between gap-3 border-t border-paper/10 px-6 py-6 text-[12px] text-paper/40 sm:flex-row lg:px-10">
            <span>© {new Date().getFullYear()} Exordium Financial Gate. {f.rights}</span>
            <a href="#top" className="hover:text-gold-2">{f.top} ↑</a>
          </div>
        </footer>
      </div>
    </section>
  )
}
