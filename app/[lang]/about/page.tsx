import type { Metadata } from 'next'
import Contact from '@/components/Contact'
import { LeaderFigure, PageHero, SectionHead } from '@/components/blocks'
import { Accent, Container, Eyebrow, StatusBadge } from '@/components/ui'
import { IMG, getDict, type Lang } from '@/lib/i18n'
import { pageMeta } from '@/lib/seo'

type P = { params: Promise<{ lang: Lang }> }

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { lang } = await params
  const t = getDict(lang)
  return pageMeta(lang, '/about', t.meta.about, t.about.text)
}

export default async function About({ params }: P) {
  const { lang } = await params
  const t = getDict(lang)
  const a = t.about
  return (
    <>
      <PageHero eyebrow={a.eyebrow} title={a.title.filter(Boolean).join(' ')} lead={a.text} image={IMG.boardroom} />

      <section>
        <Container className="grid gap-14 py-24 lg:grid-cols-12 lg:py-32">
          <div className="reveal lg:col-span-5">
            <Eyebrow n="01">{a.factsTag}</Eyebrow>
            <p className="mt-8 font-display text-[34px] leading-[1.15] lg:text-[42px]">{a.mission}</p>
          </div>
          <dl className="reveal divide-y divide-stone border-y border-stone lg:col-span-6 lg:col-start-7">
            {a.facts.map((f) => (
              <div key={f.k} className="grid grid-cols-[160px_1fr] gap-6 py-6">
                <dt className="text-[11px] font-semibold uppercase tracking-[0.2em] text-muted">{f.k}</dt>
                <dd className="text-lg">{f.v}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <section className="bg-sand">
        <Container className="py-24 lg:py-32">
          <SectionHead n="02" eyebrow={a.eyebrow}><Accent parts={a.title} tone="gold-3" /></SectionHead>
          <div className="mt-16 grid gap-px overflow-hidden rounded-2xl border border-stone bg-stone sm:grid-cols-2 lg:grid-cols-4">
            {a.values.map((v, i) => (
              <div key={v.t} className="reveal bg-sand p-8 lg:p-10">
                <span className="font-display text-lg text-gold-3">0{i + 1}</span>
                <h3 className="mt-14 font-display text-3xl">{v.t}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-muted">{v.d}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="grain relative overflow-hidden bg-navy text-paper">
        <Container className="relative py-24 lg:py-32">
          <div className="reveal"><Eyebrow n="03" dark>{a.roadmapTag}</Eyebrow></div>
          <ol className="relative mt-14 grid gap-10 lg:grid-cols-3">
            <div aria-hidden className="absolute left-0 right-0 top-[7px] hidden h-px bg-gradient-to-r from-gold via-gold/40 to-paper/10 lg:block" />
            {a.roadmap.map((r, i) => (
              <li key={r.t} className="reveal relative">
                <span className={`relative block h-[15px] w-[15px] rounded-full border-2 ${r.s === 'live' ? 'border-gold bg-gold' : r.s === 'dev' ? 'border-gold bg-navy' : 'border-paper/30 bg-navy'}`} />
                <p className="mt-8 font-display text-5xl text-paper/15">0{i + 1}</p>
                <h3 className="mt-4 font-display text-3xl">{r.t}</h3>
                <p className="mt-3 max-w-sm leading-relaxed text-paper/60">{r.d}</p>
                <div className="mt-5"><StatusBadge s={r.s} label={t.status[r.s]} dark /></div>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section>
        <Container className="grid gap-16 py-24 lg:grid-cols-12 lg:items-center lg:py-32">
          <div className="lg:col-span-5"><LeaderFigure t={t} lang={lang} /></div>
          <div className="reveal lg:col-span-6 lg:col-start-7">
            <Eyebrow n="04">{t.leader.tag}</Eyebrow>
            <h2 className="mt-6 font-display text-[48px] leading-none lg:text-[64px]">Tolib Yusupov</h2>
            <p className="mt-3 text-sm uppercase tracking-[0.2em] text-gold-3">{t.leader.role}</p>
            <div className="mt-8 space-y-5 text-lg leading-relaxed text-muted">{t.leader.bio.map((b) => <p key={b}>{b}</p>)}</div>
          </div>
        </Container>
      </section>

      <Contact t={t} lang={lang} n="05" />
    </>
  )
}
