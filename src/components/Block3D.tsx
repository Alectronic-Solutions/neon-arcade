'use client'

import { useEffect, useRef } from 'react'
import css from './block.module.css'

type Building = { x: number; y: number; w: number; d: number; h: number; name?: string; color?: string }
const BUILDINGS: Building[] = [
  { x: 40, y: 40, w: 150, d: 130, h: 60 },
  { x: 200, y: 40, w: 190, d: 130, h: 74, name: 'Neon Arcade', color: '#FF007F' },
  { x: 400, y: 40, w: 160, d: 130, h: 128, name: 'Garage', color: '#00F0FF' },
  { x: 40, y: 270, w: 220, d: 110, h: 44 },
  { x: 270, y: 270, w: 120, d: 110, h: 88 },
  { x: 400, y: 270, w: 160, d: 110, h: 56 },
  { x: 650, y: 40, w: 100, d: 130, h: 70 },
  { x: 650, y: 270, w: 100, d: 110, h: 96 },
]

/** The block from above. It tips up into 3D as you scroll. */
export default function Block3D() {
  const box = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let frame = 0
    const update = () => {
      frame = 0
      const el = box.current
      if (!el) return
      const r = el.getBoundingClientRect()
      const p = Math.min(1, Math.max(0, (innerHeight - r.top - r.height * 0.45) / (innerHeight * 0.55)))
      el.style.setProperty('--p', p.toFixed(3))
    }
    const queue = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    addEventListener('scroll', queue, { passive: true })
    addEventListener('resize', queue)
    return () => {
      removeEventListener('scroll', queue)
      removeEventListener('resize', queue)
      cancelAnimationFrame(frame)
    }
  }, [])
  return (
    <div ref={box} className={css.box} role="img" aria-label="Map of the block. Neon Arcade faces Retro Row. The garage is next door, with its entrance around the corner on 4th St.">
      <div className={css.map} aria-hidden="true">
        <span className={css.street} style={{ left: 40, top: 197 }}>Retro Row</span>
        <span className={css.street} style={{ left: 604, top: 60, transform: 'translate(-50%, -50%) rotate(90deg) translateX(50%)' }}>4th St</span>
        <svg viewBox="0 0 800 420" width="800" height="420" className={css.path}>
          <path d="M566 105h22v82H295v-12" fill="none" stroke="#FFE600" strokeWidth="5" strokeDasharray="4 11" strokeLinecap="round" />
        </svg>
        {BUILDINGS.map((b, i) => (
          <div key={i} className={`${css.b} ${b.name ? css.lit : ''}`} style={{ left: b.x, top: b.y, width: b.w, height: b.d, '--h': `${b.h}px`, '--c': b.color ?? '#3a3470' } as React.CSSProperties}>
            <i className={css.south} style={{ height: b.h }}>{b.name}</i>
            <i className={css.east} style={{ width: b.h }} />
            <i className={css.west} style={{ width: b.h }} />
            <i className={css.roof}>{b.name}</i>
          </div>
        ))}
      </div>
    </div>
  )
}
