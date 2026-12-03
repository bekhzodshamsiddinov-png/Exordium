# Exordium Financial Gate — efg.uz

Premium korporativ sayt: Next.js 15 (App Router) · Tailwind CSS 4 · 3 til (UZ / RU / EN) · statik SSG.

Dizayn manbasi: [Magic Patterns](https://www.magicpatterns.com/os/bBiGG2526fRepG8C8P679o)

## Sahifalar
| Yo'l | Tarkib |
|---|---|
| `/uz`, `/ru`, `/en` | Bosh sahifa: hero, investorlar, kompaniyalar, xizmatlar, biz haqimizda, FAQ, bog'lanish |
| `/[lang]/services` | 6 ta xizmat va ularning holati (mavjud / ishlab chiqilmoqda / rejalashtirilgan) |
| `/[lang]/about` | Kompaniya, qadriyatlar, yo'l xaritasi, rahbar |
| `/[lang]/team` | Bosh direktor va jamoa |
| `/[lang]/privacy` | Maxfiylik siyosati (lorem — to'ldirish kerak) |

## Matnlarni o'zgartirish
Barcha matnlar bitta faylda: **`lib/i18n.ts`** (`uz`, `ru`, `en` bloklari).
`Lorem` yozilgan joylar — keyin haqiqiy ma'lumot bilan almashtiriladi (yuridik nom, litsenziya, STIR, ish vaqti, tashkil etilgan yil va h.k.).

Rasmlar manzillari ham `lib/i18n.ts` → `IMG` ichida.

## Ariza formasi → Telegram
Forma `/api/contact` ga yuboradi, u esa Telegram botga xabar jo'natadi.
Vercel → Project → Settings → Environment Variables:

```
TELEGRAM_BOT_TOKEN=123456:ABC...   # @BotFather dan
TELEGRAM_CHAT_ID=-100...           # xabar boradigan guruh/kanal ID
```
O'zgaruvchilar qo'shilmaguncha forma foydalanuvchiga "yuborib bo'lmadi, qo'ng'iroq qiling" degan xabar va telefon raqamini ko'rsatadi.

## SEO
- Har sahifa uchun alohida `title`, `description`, canonical, `hreflang`, Open Graph
- `sitemap.xml`, `robots.txt`, favicon, JSON-LD (`FinancialService`)
- Eski manzillar (`/services.html` va h.k.) yangilariga 308 bilan yo'naltiriladi

## Ishga tushirish
```bash
npm install
npm run dev     # http://localhost:3000
npm run build
```
