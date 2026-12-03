// Downloads site images into public/media at build time (skips files already committed).
import { existsSync, mkdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

const DIR = join(process.cwd(), 'public', 'media')
const MP = 'https://cdn.magicpatterns.com/patterns/generated-images/'
const EFG = 'https://efg.uz/assets/images/'
const FILES = {
  'logo.png': EFG + 'logo-efg.png',
  'tolib-yusupov.png': EFG + 'team/tolib-yusupov.png',
  'sobirov.png': EFG + 'team/sobirov.png',
  'karimov.png': EFG + 'team/karimov.png',
  'mamadaliyev.png': EFG + 'team/mamadaliyev.png',
  'kuchkarov.png': EFG + 'team/kuchkarov.png',
  'hero.jpg': MP + '1b5d3229-319b-48e9-bf7a-1a2abc144272.jpg',
  'investor.jpg': MP + '45cd25c7-f488-4e20-8d7e-9f735b215d75.jpg',
  'boardroom.jpg': MP + 'c11dfc16-ba51-4f70-86b4-fb9d976acbd1.jpg',
}
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36'

mkdirSync(DIR, { recursive: true })
let failed = 0
for (const [name, url] of Object.entries(FILES)) {
  const out = join(DIR, name)
  if (existsSync(out)) { console.log(`[media] ${name} — already present`); continue }
  try {
    const r = await fetch(url, { headers: { 'User-Agent': UA, Accept: 'image/*' } })
    const type = r.headers.get('content-type') || ''
    if (!r.ok || !type.startsWith('image/')) throw new Error(`${r.status} ${type}`)
    const buf = Buffer.from(await r.arrayBuffer())
    writeFileSync(out, buf)
    console.log(`[media] ${name} — ${(buf.length / 1024).toFixed(0)} KB`)
  } catch (e) {
    failed++
    console.error(`[media] ${name} — FAILED (${e.message}) from ${url}`)
  }
}
if (failed) { console.error(`[media] ${failed} file(s) missing — aborting build so the live site keeps working images`); process.exit(1) }
