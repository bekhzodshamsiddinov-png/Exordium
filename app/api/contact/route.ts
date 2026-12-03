import { NextResponse } from 'next/server'

export const runtime = 'nodejs'

const esc = (s: string) => s.replace(/[<>&]/g, (c) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;' })[c]!)

export async function POST(req: Request) {
  let body: Record<string, unknown>
  try { body = await req.json() } catch { return NextResponse.json({ ok: false }, { status: 400 }) }

  // honeypot: bots fill hidden fields
  if (typeof body.company === 'string' && body.company) return NextResponse.json({ ok: true })

  const name = String(body.name || '').trim().slice(0, 80)
  const phone = String(body.phone || '').replace(/[^\d+]/g, '').slice(0, 16)
  const topic = body.topic === 'brokerage' ? 'Brokerlik' : 'Korporativ xizmatlar'
  const lang = String(body.lang || 'uz').slice(0, 2).toUpperCase()

  if (name.length < 2 || !/^\+998\d{9}$/.test(phone)) {
    return NextResponse.json({ ok: false, error: 'invalid' }, { status: 422 })
  }

  const token = process.env.TELEGRAM_BOT_TOKEN
  const chatId = process.env.TELEGRAM_CHAT_ID
  if (!token || !chatId) {
    console.error('[contact] TELEGRAM_BOT_TOKEN / TELEGRAM_CHAT_ID not configured — request not delivered', { topic, lang })
    return NextResponse.json({ ok: false, error: 'not_configured' }, { status: 503 })
  }

  const text = [
    '<b>📩 Yangi murojaat — efg.uz</b>',
    '',
    `<b>Mavzu:</b> ${esc(topic)}`,
    `<b>Ism:</b> ${esc(name)}`,
    `<b>Telefon:</b> ${esc(phone)}`,
    `<b>Til:</b> ${esc(lang)}`,
    `<b>Vaqt:</b> ${new Date().toLocaleString('uz-UZ', { timeZone: 'Asia/Tashkent' })}`,
  ].join('\n')

  try {
    const r = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chat_id: chatId, text, parse_mode: 'HTML' }),
    })
    if (!r.ok) throw new Error(`telegram ${r.status}`)
    return NextResponse.json({ ok: true })
  } catch (e) {
    console.error('[contact] delivery failed', e)
    return NextResponse.json({ ok: false, error: 'delivery_failed' }, { status: 502 })
  }
}
