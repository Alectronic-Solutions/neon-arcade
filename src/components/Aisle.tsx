'use client'

import { Fragment, useEffect, useRef } from 'react'
import { games } from '@/data/arcade'
import Cabinet3D from './Cabinet3D'
import css from './aisle.module.css'

const AISLE = 150
const FLOOR = 185
const GAP = 205
const ROWS = [6, 5, 4, 3, 2, 1, 0]
const SIGNS = [
  { text: 'Play all 24 cabinets', style: { '--z': '-330px', '--at': 0.05, '--c': '#00F0FF' } },
  { text: 'Tokens and food are in the price', style: { '--z': '-660px', '--at': 0.28, '--c': '#FF4FA3' } },
  { text: 'Your host stays with you', style: { '--z': '-990px', '--at': 0.62, '--c': '#FFE600' } },
]

/** The opening: you walk down the arcade as you scroll. */
export default function Aisle() {
  const track = useRef<HTMLElement>(null)
  const stage = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let frame = 0
    const update = () => {
      frame = 0
      const t = track.current
      const s = stage.current
      if (!t || !s) return
      const p = Math.min(1, Math.max(0, -t.getBoundingClientRect().top / Math.max(1, t.offsetHeight - s.offsetHeight)))
      s.style.setProperty('--p', p.toFixed(4))
    }
    const queue = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', queue, { passive: true })
    window.addEventListener('resize', queue)
    return () => {
      window.removeEventListener('scroll', queue)
      window.removeEventListener('resize', queue)
      cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <section ref={track} className={css.track}>
      <div ref={stage} className={css.stage}>
        <div className={css.view} aria-hidden="true">
          <div className={css.world}>
            <div className={css.item}><div className={css.wall}><b>This could be your party</b><i /></div></div>
            <div className={css.item}><div className={css.floor} /></div>
            <div className={css.item}><div className={css.ceiling} /></div>
            {ROWS.map((row) => (
              <Fragment key={row}>
                {row % 2 === 0 && row > 0 && (
                  <div className={css.item}>
                    <div className={css.sign} style={SIGNS[row / 2 - 1].style as React.CSSProperties}>{SIGNS[row / 2 - 1].text}</div>
                  </div>
                )}
                <Cabinet3D game={games[(row * 2) % 12]} side={-1} aisle={AISLE} floor={FLOOR} z={130 - row * GAP} />
                <Cabinet3D game={games[(row * 2 + 1) % 12]} side={1} aisle={AISLE} floor={FLOOR} z={130 - row * GAP} />
              </Fragment>
            ))}
          </div>
        </div>
        <div className={css.copy}>
          <h1 className={css.title}>Neon Arcade</h1>
          <p className={css.lead}>Private arcade parties in Sacramento for 10 to 150 people, from $18 a guest.</p>
        </div>
        <div className={css.actions}>
          <a href="#book" className="btn btn-hot">Price your party</a>
          <a href="#packages" className="btn btn-line">See the packages</a>
        </div>
        <ul className="sr-only">
          {SIGNS.map((s) => (
            <li key={s.text}>{s.text}</li>
          ))}
        </ul>
      </div>
    </section>
  )
}
