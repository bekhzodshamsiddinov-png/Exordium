import type { MetadataRoute } from 'next'
import { LANGS, SITE_URL } from '@/lib/i18n'

const PATHS = ['', '/services', '/about', '/team', '/privacy']

export default function sitemap(): MetadataRoute.Sitemap {
  return PATHS.flatMap((p) =>
    LANGS.map((l) => ({
      url: `${SITE_URL}/${l}${p}`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: p === '' ? 1 : 0.7,
      alternates: { languages: Object.fromEntries(LANGS.map((x) => [x, `${SITE_URL}/${x}${p}`])) },
    })),
  )
}
