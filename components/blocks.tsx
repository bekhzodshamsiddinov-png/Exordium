import Image from 'next/image'
import { IMG, type Dict, type Lang } from '@/lib/i18n'
import { Arrow, Container, Eyebrow, StatusBadge } from './ui'

/** Dark hero used on inner pages */
export function PageHero({ eyebrow, title, lead, image = IMG.hero }: { eyebrow: string; title: string; lead: string; image?: string }) {
  return (
    <section className="grain relative overflow-hidden bg-navy text-paper">
      <div className="slowzoom absolute inset-y-0 right-0 w-full opacity-30 lg:w-[55%] lg:opacity-70"><Image src={image} alt="" fill priority sizes="(min-width:1024px) 55vw, 100vw" className="object-cover" /></div>
      <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/95 to-navy/40" />
      <div className="absolute inset-0 bg-gradient-to-t from-navy via-transparent to-navy/70" />
      <Container className="relative pb-20 pt-40 lg:pb-28 lg:pt-52">
        <p className="rise flex items-center gap-4 text-[11px] font-semibold uppercase tracking-[0.32em] text-gold-2"><span className="h-px w-10 bg-gold" />{eyebrow}</p>
        <h1 className="rise rise-2 mt-8 max-w-4xl font-display text-[48px] font-medium leading-[1] sm:text-[64px] lg:text-[88px]">{title}</h1>
        <p className="rise rise-3 mt-8 max-w-2xl text-lg leading-relaxed text-paper/70">{lead}</p>
      </Container>
    </section>
  )
}

export function ServicesGrid({ t, detailed }: { t: Dict; detailed?: boolean }) {
  return (
    <div className={`grid gap-px overflow-hidden rounded-2xl border border-stone bg-stone sm:grid-cols-2 ${detailed ? '' : 'lg:grid-cols-3'}`}>
      {t.services.items.map((s, i) => (
        <article key={s.t} className="reveal group flex min-h-[260px] flex-col bg-paper p-8 transition duration-500 hover:bg-white lg:p-10">
          <div className="flex items-center justify-between gap-4">
            <span className="font-display text-lg text-gold-3">{String(i + 1).padStart(2, '0')}</span>
            <StatusBadge s={s.s} label={t.status[s.s]} />
          </div>
          <h3 className="mt-auto pt-12 font-display text-[30px] leading-tight transition group-hover:text-gold-3 lg:text-[34px]">{s.t}</h3>
          <p className="mt-3 text-[15px] leading-relaxed text-muted">{detailed ? s.long : s.d}</p>
        </article>
      ))}
    </div>
  )
}

export function LeaderFigure({ t, lang, full }: { t: Dict; lang: Lang; full?: boolean }) {
  return (
    <figure className="reveal relative">
      <div className="overflow-hidden rounded-2xl bg-stone">
        <Image src={IMG.ceo} alt="Tolib Yusupov" width={506} height={608} sizes="(min-width:1024px) 40vw, 100vw" className="aspect-[4/5] w-full object-cover object-top" />
      </div>
      {!full && (
        <figcaption className="relative -mt-24 ml-5 mr-5 rounded-2xl bg-navy p-7 text-paper shadow-2xl shadow-navy/30 lg:-ml-16 lg:mr-10">
          <p className="text-[11px] uppercase tracking-[0.28em] text-gold-2">{t.leader.role}</p>
          <p className="mt-2 font-display text-3xl">Tolib Yusupov</p>
          <p className="mt-3 text-sm leading-relaxed text-paper/65">{t.leader.short}</p>
          <a href={`/${lang}/team`} className="group mt-5 inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.16em] text-gold-2">{t.leader.meet} <Arrow className="transition group-hover:translate-x-1" /></a>
        </figcaption>
      )}
    </figure>
  )
}

export function SectionHead({ n, eyebrow, children, aside }: { n?: string; eyebrow: string; children: React.ReactNode; aside?: React.ReactNode }) {
  return (
    <div className="reveal flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
      <div>
        <Eyebrow n={n}>{eyebrow}</Eyebrow>
        <h2 className="mt-6 max-w-3xl font-display text-[42px] font-medium leading-[1.02] sm:text-[52px] lg:text-[64px]">{children}</h2>
      </div>
      {aside}
    </div>
  )
}
