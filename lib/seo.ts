import type { Metadata } from 'next'
import { IMG, LANGS, SITE_URL, type Lang } from './i18n'

const OG_LOCALE: Record<Lang, string> = { uz: 'uz_UZ', ru: 'ru_RU', en: 'en_US' }

export function pageMeta(lang: Lang, path: string, title: string, description: string): Metadata {
  const languages = Object.fromEntries(LANGS.map((l) => [l, `/${l}${path}`]))
  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    alternates: { canonical: `/${lang}${path}`, languages: { ...languages, 'x-default': `/uz${path}` } },
    openGraph: {
      type: 'website',
      siteName: 'Exordium Financial Gate',
      title,
      description,
      url: `/${lang}${path}`,
      locale: OG_LOCALE[lang],
      images: [{ url: IMG.hero, width: 928, height: 1152, alt: 'Exordium Financial Gate' }],
    },
    twitter: { card: 'summary_large_image', title, description, images: [IMG.hero] },
  }
}
