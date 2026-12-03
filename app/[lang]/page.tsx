import type { Metadata } from 'next'
import Contact from '@/components/Contact'
import Faq from '@/components/Faq'
import { LeaderFigure, SectionHead, ServicesGrid } from '@/components/blocks'
import { Accent, Arrow, Container, Eyebrow, InfoIcon, StatusBadge } from '@/components/ui'
import { IMG, getDict, type Lang } from '@/lib/i18n'
import { pageMeta } from '@/lib/seo'

type P = { params: Promise<{ lang: Lang }> }

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { lang } = await params
  const t = getDict(lang)
  return pageMeta(lang, '', t.meta.title, t.meta.description)
}

export default async function Home({ params }: P) {
  const { lang } = await params
  const t = getDict(lang)
  const h = t.hero

  return (
    <>
      {/* ───────── HERO ───────── */}
      <section className="grain relative overflow-hidden bg-navy text-paper">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={IMG.hero} alt="" fetchPriority="high" className="slowzoom absolute inset-y-0 right-0 h-full w-full object-cover opacity-50 lg:w-[58%] lg:opacity-100" />
        <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/95 to-navy/30 lg:via-navy/80 lg:to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy via-transparent to-navy/70" />

        <Container className="relative grid pb-16 pt-36 lg:min-h-[860px] lg:grid-cols-12 lg:pb-24 lg:pt-48">
          <div className="lg:col-span-7">
            <p className="rise flex items-center gap-4 text-[11px] font-semibold uppercase tracking-[0.32em] text-gold-2"><span className="h-px w-10 bg-gold" />{h.tag}</p>
            <h1 className="rise rise-2 mt-8 font-display text-[50px] font-medium leading-[0.98] tracking-[-0.01em] sm:text-[72px] lg:text-[96px]">
              <Accent parts={h.title} />
            </h1>
            <p className="rise rise-3 mt-8 max-w-xl text-[17px] leading-relaxed text-paper/70">{h.lead}</p>
            <div className="rise rise-4 mt-11 flex flex-wrap items-center gap-4">
              <a href="#companies" className="group inline-flex items-center gap-3 rounded-full bg-gold px-7 py-4 text-[13px] font-semibold uppercase tracking-[0.14em] text-navy transition hover:bg-gold-2">
                {h.ctaCompanies} <Arrow className="transition group-hover:translate-x-1" />
              </a>
              <a href="#investors" className="inline-flex items-center gap-3 rounded-full border border-paper/25 px-7 py-4 text-[13px] font-semibold uppercase tracking-[0.14em] text-paper transition hover:border-paper/60">
                {h.ctaInvestors}
              </a>
            </div>
            <div className="rise rise-4 mt-10 inline-flex items-center gap-3 rounded-full border border-paper/10 bg-paper/5 px-4 py-2 text-[12px] text-paper/70 backdrop-blur">
              <span className="relative flex h-2 w-2"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400/60" /><span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" /></span>
              {h.statusLine}
            </div>
          </div>
          <div className="relative hidden lg:col-span-5 lg:flex lg:items-end lg:justify-end">
            <div className="rise rise-4 w-[300px] rounded-2xl border border-paper/15 bg-navy/60 p-6 backdrop-blur-md">
              <p className="text-[11px] uppercase tracking-[0.28em] text-gold-2">{h.officeTag}</p>
              <p className="mt-3 font-display text-2xl leading-snug">{h.office[0]}<br />{h.office[1]}</p>
              <div className="hairline my-5 opacity-60" />
              <p className="text-sm text-paper/60">{h.city}</p>
            </div>
          </div>
        </Container>

        <div className="relative border-t border-paper/10">
          <Container className="grid grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-paper/10">
            {t.stats.map((s) => (
              <div key={s.l} className="py-8 pr-4 lg:px-8 lg:first:pl-0">
                <p className="font-display text-4xl text-gold-2 lg:text-5xl">{s.v}</p>
                <p className="mt-2 text-[13px] leading-snug text-paper/60">{s.l}</p>
              </div>
            ))}
          </Container>
        </div>
      </section>

      {/* ───────── INVESTORS ───────── */}
      <section id="investors">
        <Container className="grid gap-14 py-24 lg:grid-cols-12 lg:py-36">
          <div className="reveal lg:col-span-5">
            <Eyebrow n="01">{t.investors.eyebrow}</Eyebrow>
            <h2 className="mt-6 font-display text-[42px] font-medium leading-[1.02] sm:text-[52px] lg:text-[64px]"><Accent parts={[t.investors.title[0], t.investors.title[1], '']} tone="gold-3" /></h2>
            <div className="relative mt-12 overflow-hidden rounded-2xl">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={IMG.investor} alt="" loading="lazy" className="aspect-[4/3] w-full object-cover transition duration-[1.5s] hover:scale-105" />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/90 to-transparent p-6 text-paper">
                <p className="text-[11px] uppercase tracking-[0.28em] text-gold-2">{t.investors.imageTag}</p>
                <p className="mt-2 font-display text-2xl">{t.investors.imageText}</p>
              </div>
            </div>
          </div>
          <div className="lg:col-span-6 lg:col-start-7 lg:pt-16">
            <p className="reveal text-lg leading-relaxed text-muted">{t.investors.text}</p>
            <div className="mt-12 divide-y divide-stone border-y border-stone">
              {t.investors.cards.map((c, i) => (
                <div key={c.t} className="reveal group grid grid-cols-[48px_1fr] gap-4 py-8">
                  <span className="font-display text-xl text-gold-3">0{i + 1}</span>
                  <div>
                    <h3 className="font-display text-[28px] leading-tight transition group-hover:text-gold-3">{c.t}</h3>
                    <p className="mt-3 leading-relaxed text-muted">{c.d}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="reveal mt-10 flex gap-4 rounded-2xl bg-sand p-6">
              <InfoIcon />
              <p className="text-sm leading-relaxed text-muted"><b className="font-semibold text-ink">{t.investors.noticeStrong}</b> {t.investors.notice}</p>
            </div>
          </div>
        </Container>
      </section>

      {/* ───────── COMPANIES ───────── */}
      <section id="companies" className="grain relative overflow-hidden bg-navy text-paper">
        <Container className="relative py-24 lg:py-36">
          <div className="reveal grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <Eyebrow n="02" dark>{t.companies.eyebrow}</Eyebrow>
              <h2 className="mt-6 font-display text-[42px] font-medium leading-[1.02] sm:text-[52px] lg:text-[68px]"><Accent parts={[t.companies.title[0], t.companies.title[1], '']} />.</h2>
            </div>
            <p className="text-lg leading-relaxed text-paper/65 lg:col-span-5">{t.companies.text}</p>
          </div>

          <div className="mt-16 grid gap-6 lg:grid-cols-2">
            {t.companies.cards.map((c, i) => (
              <article key={c.t} className="reveal group relative overflow-hidden rounded-2xl border border-paper/10 bg-navy-2/70 p-8 transition duration-500 hover:-translate-y-1 hover:border-gold/50 lg:p-10">
                <div className="flex items-start justify-between">
                  <StatusBadge s="live" label={t.status.live} dark />
                  <span className="font-display text-6xl text-paper/10 transition group-hover:text-gold/30">0{i + 1}</span>
                </div>
                <h3 className="mt-10 font-display text-4xl">{c.t}</h3>
                <p className="mt-4 max-w-md leading-relaxed text-paper/60">{c.d}</p>
                <ul className="mt-8 space-y-3 text-[15px] text-paper/80">
                  {c.points.map((p) => <li key={p} className="flex gap-3"><span className="mt-2.5 h-px w-4 shrink-0 bg-gold" />{p}</li>)}
                </ul>
              </article>
            ))}
          </div>

          <div className="mt-24">
            <p className="reveal text-[11px] font-semibold uppercase tracking-[0.32em] text-gold-2">{t.companies.processTag}</p>
            <ol className="mt-10 grid gap-px overflow-hidden rounded-2xl bg-paper/10 md:grid-cols-2 lg:grid-cols-4">
              {t.companies.steps.map((s, i) => (
                <li key={s.t} className="reveal bg-navy p-8">
                  <p className="font-display text-5xl text-gold-2">{String(i + 1).padStart(2, '0')}</p>
                  <h3 className="mt-6 text-lg font-semibold">{s.t}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-paper/55">{s.d}</p>
                </li>
              ))}
            </ol>
          </div>
          <div className="reveal mt-12 flex flex-col items-start justify-between gap-6 border-t border-paper/10 pt-10 sm:flex-row sm:items-center">
            <p className="max-w-lg text-sm text-paper/55">{t.companies.note}</p>
            <a href="#contact" className="group inline-flex items-center gap-3 rounded-full bg-gold px-7 py-4 text-[13px] font-semibold uppercase tracking-[0.14em] text-navy transition hover:bg-gold-2">{t.companies.cta} <Arrow className="transition group-hover:translate-x-1" /></a>
          </div>
        </Container>
      </section>

      {/* ───────── SERVICES ───────── */}
      <section>
        <Container className="py-24 lg:py-36">
          <SectionHead n="03" eyebrow={t.services.eyebrow}
            aside={<a href={`/${lang}/services`} className="group inline-flex items-center gap-3 self-start border-b border-ink pb-1 text-[13px] font-semibold uppercase tracking-[0.14em] transition hover:border-gold-3 hover:text-gold-3 lg:self-auto">{t.services.all} <Arrow className="transition group-hover:translate-x-1" /></a>}>
            {t.services.title}
          </SectionHead>
          <div className="mt-16"><ServicesGrid t={t} /></div>
          <p className="mt-6 text-xs text-muted">{t.services.risk}</p>
        </Container>
      </section>

      {/* ───────── ABOUT + LEADER ───────── */}
      <section className="bg-sand">
        <Container className="grid gap-16 py-24 lg:grid-cols-12 lg:py-36">
          <div className="reveal lg:col-span-6">
            <Eyebrow n="04">{t.about.eyebrow}</Eyebrow>
            <h2 className="mt-6 font-display text-[42px] font-medium leading-[1.02] sm:text-[52px] lg:text-[64px]"><Accent parts={t.about.title} tone="gold-3" /></h2>
            <p className="mt-8 text-lg leading-relaxed text-muted">{t.about.mission}</p>
            <div className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2">
              {t.about.values.map((v) => (
                <div key={v.t}>
                  <div className="h-px w-12 bg-gold" />
                  <h3 className="mt-5 font-display text-2xl">{v.t}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{v.d}</p>
                </div>
              ))}
            </div>
            <a href={`/${lang}/about`} className="group mt-12 inline-flex items-center gap-3 border-b border-ink pb-1 text-[13px] font-semibold uppercase tracking-[0.14em] transition hover:border-gold-3 hover:text-gold-3">{t.nav.about} <Arrow className="transition group-hover:translate-x-1" /></a>
          </div>
          <div className="lg:col-span-5 lg:col-start-8"><LeaderFigure t={t} lang={lang} /></div>
        </Container>
      </section>

      {/* ───────── FAQ ───────── */}
      <section>
        <Container className="grid gap-12 py-24 lg:grid-cols-12 lg:py-32">
          <div className="reveal lg:col-span-4">
            <Eyebrow n="05">{t.faq.eyebrow}</Eyebrow>
            <h2 className="mt-6 font-display text-[42px] font-medium leading-[1.02] lg:text-[56px]">{t.faq.title}</h2>
          </div>
          <div className="reveal lg:col-span-8"><Faq items={t.faq.items} /></div>
        </Container>
      </section>

      <Contact t={t} lang={lang} />
    </>
  )
}
