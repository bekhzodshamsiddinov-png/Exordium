import type { Metadata } from 'next'
import Contact from '@/components/Contact'
import { PageHero, ServicesGrid } from '@/components/blocks'
import { Container, InfoIcon } from '@/components/ui'
import { IMG, getDict, type Lang } from '@/lib/i18n'
import { pageMeta } from '@/lib/seo'

type P = { params: Promise<{ lang: Lang }> }

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { lang } = await params
  const t = getDict(lang)
  return pageMeta(lang, '/services', t.meta.services, t.services.text)
}

export default async function Services({ params }: P) {
  const { lang } = await params
  const t = getDict(lang)
  return (
    <>
      <PageHero eyebrow={t.services.eyebrow} title={t.services.title} lead={t.services.text} image={IMG.investor} />
      <section>
        <Container className="py-24 lg:py-32">
          <p className="reveal max-w-2xl text-lg leading-relaxed text-muted">{t.pages.servicesLead}</p>
          <div className="reveal mt-8 flex flex-wrap gap-6 text-sm text-muted">
            {(['live', 'dev', 'plan'] as const).map((s) => (
              <span key={s} className="inline-flex items-center gap-2"><span className={`h-2 w-2 rounded-full ${s === 'live' ? 'bg-emerald-500' : s === 'dev' ? 'bg-amber-500' : 'bg-stone'}`} />{t.status[s]}</span>
            ))}
          </div>
          <div className="mt-14"><ServicesGrid t={t} detailed /></div>
          <div className="reveal mt-8 flex gap-4 rounded-2xl bg-sand p-6">
            <InfoIcon />
            <p className="text-sm leading-relaxed text-muted">{t.services.risk}</p>
          </div>
        </Container>
      </section>
      <Contact t={t} lang={lang} n="—" />
    </>
  )
}
