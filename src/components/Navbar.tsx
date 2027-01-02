'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { useInertBehind } from './useInertBehind'

const LINKS = [
  { label: 'Packages', href: '/#packages' },
  { label: 'Games', href: '/#games' },
  { label: 'How a party runs', href: '/#gallery' },
  { label: 'Questions', href: '/#faq' },
  { label: 'Contact', href: '/contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const toggle = useRef<HTMLButtonElement>(null)

  useInertBehind(open, () => [toggle.current?.closest('header')])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      setOpen(false)
      toggle.current?.focus()
    }
    const wide = window.matchMedia('(min-width: 1024px)')
    const close = () => setOpen(false)
    const before = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    wide.addEventListener('change', close)
    return () => {
      document.body.style.overflow = before
      window.removeEventListener('keydown', onKey)
      wide.removeEventListener('change', close)
    }
  }, [open])

  return (
    <div className="sticky top-0 z-50 h-0">
      <header className="absolute inset-x-0 top-0 bg-arcade-bg/95">
      <nav aria-label="Main" className="wrap flex h-16 items-center justify-between gap-6">
        <Link href="/" className="sign-text text-2xl sm:text-3xl" onClick={() => setOpen(false)}>Neon Arcade</Link>
        <ul className="hidden items-center gap-8 lg:flex">
          {LINKS.map((l) => (
            <li key={l.href}><Link href={l.href} className="py-3 text-arcade-soft transition-colors hover:text-white">{l.label}</Link></li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          <Link href="/#book" className="btn btn-hot btn-small max-sm:hidden">Price your party</Link>
          <button ref={toggle} type="button" aria-expanded={open} aria-controls="menu" onClick={() => setOpen((o) => !o)} className="min-h-11 px-3 font-bold lg:hidden">
            {open ? 'Close' : 'Menu'}
          </button>
        </div>
      </nav>
      {open && (
        <div id="menu" className="h-[calc(100svh-4rem)] overflow-y-auto bg-arcade-bg px-5 pb-10 lg:hidden">
          <ul>
            {LINKS.map((l) => (
              <li key={l.href}><Link href={l.href} onClick={() => setOpen(false)} className="block border-b border-white/15 py-4 text-3xl font-extrabold">{l.label}</Link></li>
            ))}
          </ul>
          <Link href="/#book" onClick={() => setOpen(false)} className="btn btn-hot mt-8 w-full">Price your party</Link>
          <p className="mt-6 text-arcade-soft"><a className="link" href="tel:+19165550143">(916) 555-0143</a>, 412 Retro Row</p>
        </div>
      )}
    </header>
      </div>
  )
}
