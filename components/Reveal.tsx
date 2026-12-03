'use client'

import { useEffect } from 'react'

/** Fades `.reveal` elements in once they have scrolled into (or past) the viewport. */
export default function Reveal() {
  useEffect(() => {
    document.documentElement.classList.add('js')
    let pending = Array.from(document.querySelectorAll<HTMLElement>('.reveal'))
    let raf = 0
    const check = () => {
      raf = 0
      const limit = window.innerHeight * 0.94
      pending = pending.filter((el) => {
        if (el.getBoundingClientRect().top < limit) { el.classList.add('in'); return false }
        return true
      })
      if (!pending.length) window.removeEventListener('scroll', onScroll)
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(check) }
    check()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); cancelAnimationFrame(raf) }
  }, [])
  return null
}
