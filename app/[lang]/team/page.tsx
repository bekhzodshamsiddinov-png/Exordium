import Image from 'next/image'
import type { Metadata } from 'next'
import Contact from '@/components/Contact'
import { Container, Eyebrow } from '@/components/ui'
import { IMG, TEAM, getDict, type Lang } from '@/lib/i18n'
import { pageMeta } from '@/lib/seo'

type P = { params: Promise<{ lang: Lang }> }

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { lang } = await params
  const t = getDict(lang)
  return pageMeta(lang, '/team', t.meta.team, t.pages.teamLead)
}

export default async function Team({ params }: P) {
  const { lang } = await params
  const t = getDict(lang)
  const l = t.leader
  return (
    <>
      <section className="grain relative overflow-hidden bg-navy text-paper">
        <Container className="relative grid gap-14 pb-20 pt-36 lg:grid-cols-12 lg:items-end lg:pb-28 lg:pt-48">
          <div className="lg:col-span-7">
            <p className="rise flex items-center gap-4 text-[11px] font-semibold uppercase tracking-[0.32em] text-gold-2"><span className="h-px w-10 bg-gold" />{l.tag}</p>
            <h1 className="rise rise-2 mt-8 font-display text-[56px] font-medium leading-[0.95] lg:text-[104px]">Tolib<br /><em className="italic text-gold-2">Yusupov</em></h1>
            <p className="rise rise-3 mt-6 text-sm uppercase tracking-[0.22em] text-paper/60">{l.role} · Exordium Financial Gate</p>
            <div className="rise rise-4 mt-10 max-w-xl space-y-5 text-[17px] leading-relaxed text-paper/70">{l.bio.map((b) => <p key={b}>{b}</p>)}</div>
          </div>
          <div className="rise rise-3 lg:col-span-4 lg:col-start-9">
            <div className="overflow-hidden rounded-2xl border border-paper/10 bg-navy-2">
                    <Image src={IMG.ceo} alt="Tolib Yusupov" width={506} height={608} priority sizes="(min-width:1024px) 33vw, 100vw" className="aspect-[4/5] w-full object-cover object-top" />
            </div>
          </div>
        </Container>
      </section>

      <section>
        <Container className="py-24 lg:py-32">
          <div className="reveal flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <Eyebrow n="02">{l.teamTitle}</Eyebrow>
              <h2 className="mt-6 font-display text-[44px] leading-none lg:text-[64px]">{l.teamTitle}</h2>
            </div>
            <p className="max-w-md text-muted">{l.teamText}</p>
          </div>
          <ul className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {TEAM.map((m) => (
              <li key={m.email} className="reveal group">
                <div className="overflow-hidden rounded-2xl bg-sand">
                            <Image src={IMG.team + m.photo} alt={m.name} width={800} height={1000} sizes="(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw" className="aspect-[4/5] w-full object-cover object-top grayscale-[35%] transition duration-700 group-hover:scale-[1.03] group-hover:grayscale-0" />
                </div>
                <h3 className="mt-6 font-display text-[26px] leading-tight">{m.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{m.role[lang]}</p>
                <a href={`mailto:${m.email}`} className="mt-4 inline-block border-b border-stone pb-0.5 text-sm text-gold-3 transition hover:border-gold-3">{m.email}</a>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <Contact t={t} lang={lang} n="03" />
    </>
  )
}
