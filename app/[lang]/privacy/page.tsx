import type { Metadata } from 'next'
import Contact from '@/components/Contact'
import { PageHero } from '@/components/blocks'
import { Container } from '@/components/ui'
import { getDict, type Lang } from '@/lib/i18n'
import { pageMeta } from '@/lib/seo'

type P = { params: Promise<{ lang: Lang }> }

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { lang } = await params
  const t = getDict(lang)
  return pageMeta(lang, '/privacy', t.meta.privacy, t.privacy.body[0])
}

export default async function Privacy({ params }: P) {
  const { lang } = await params
  const t = getDict(lang)
  const p = t.privacy
  return (
    <>
      <PageHero eyebrow={t.footer.legal} title={p.title} lead={p.updated} />
      <section>
        <Container className="max-w-3xl py-24 lg:py-32">
          <div className="space-y-6 text-lg leading-relaxed text-muted">{p.body.map((b) => <p key={b}>{b}</p>)}</div>
          <h2 id="terms" className="mt-16 font-display text-4xl text-ink">{t.footer.terms}</h2>
          <p className="mt-4 text-lg leading-relaxed text-muted">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.</p>
          <h2 id="disclosure" className="mt-16 font-display text-4xl text-ink">{t.footer.disclosure}</h2>
          <p className="mt-4 text-lg leading-relaxed text-muted">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
        </Container>
      </section>
      <Contact t={t} lang={lang} n="—" />
    </>
  )
}
