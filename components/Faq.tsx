'use client'

import { useState } from 'react'

export default function Faq({ items }: { items: readonly { q: string; a: string }[] }) {
  const [open, setOpen] = useState(0)
  return (
    <div>
      {items.map((f, i) => {
        const on = open === i
        return (
          <div key={f.q} className="border-b border-stone">
            <button onClick={() => setOpen(on ? -1 : i)} aria-expanded={on} aria-controls={`faq-${i}`}
              className="group flex w-full items-center justify-between gap-6 py-7 text-left">
              <span className="font-display text-[24px] leading-snug transition group-hover:text-gold-3 lg:text-[28px]">{f.q}</span>
              <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-full border text-xl transition duration-300 ${on ? 'rotate-45 border-gold bg-gold text-navy' : 'border-stone'}`}>+</span>
            </button>
            <div id={`faq-${i}`} role="region" className={`grid transition-all duration-500 ${on ? 'grid-rows-[1fr] pb-7' : 'grid-rows-[0fr]'}`}>
              <p className="max-w-2xl overflow-hidden leading-relaxed text-muted">{f.a}</p>
            </div>
          </div>
        )
      })}
    </div>
  )
}
