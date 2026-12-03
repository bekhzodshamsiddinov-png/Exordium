import type { ReactNode } from 'react'
import type { Viewport } from 'next'
import { notFound } from 'next/navigation'
import '@fontsource/cormorant-garamond/400.css'
import '@fontsource/cormorant-garamond/500.css'
import '@fontsource/cormorant-garamond/600.css'
import '@fontsource/cormorant-garamond/400-italic.css'
import '@fontsource/cormorant-garamond/500-italic.css'
import '@fontsource/manrope/300.css'
import '@fontsource/manrope/400.css'
import '@fontsource/manrope/500.css'
import '@fontsource/manrope/600.css'
import '@fontsource/manrope/700.css'
import Header from '@/components/Header'
import Reveal from '@/components/Reveal'
import { CONTACT, IMG, LANGS, SITE_URL, getDict, isLang } from '@/lib/i18n'
import '../globals.css'


export const viewport: Viewport = { themeColor: '#0c1a2b', width: 'device-width', initialScale: 1 }
export const dynamicParams = false
export function generateStaticParams() { return LANGS.map((lang) => ({ lang })) }

export default async function LangLayout({ children, params }: { children: ReactNode; params: Promise<{ lang: string }> }) {
  const { lang } = await params
  if (!isLang(lang)) notFound()
  const t = getDict(lang)

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FinancialService',
    name: 'Exordium Financial Gate',
    url: SITE_URL,
    logo: SITE_URL + IMG.logo,
    image: SITE_URL + IMG.hero,
    email: CONTACT.email,
    telephone: CONTACT.phone.replace(/\s/g, ''),
    description: t.meta.description,
    address: { '@type': 'PostalAddress', streetAddress: 'Nest One, C blok, 20-qavat, 161-ofis', addressLocality: 'Toshkent', addressCountry: 'UZ' },
    areaServed: 'UZ',
    availableLanguage: ['uz', 'ru', 'en'],
  }

  return (
    <html lang={lang}>
      <body id="top">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-gold focus:px-4 focus:py-2 focus:text-navy">Skip</a>
        <Header lang={lang} t={t.nav} />
        <main id="main">{children}</main>
        <Reveal />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  )
}
