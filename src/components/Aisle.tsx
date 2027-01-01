'use client'

import { useEffect, useRef, useState } from 'react'
import type { Path } from '@/lib/photo-gl'
import { PhotoScene, type PhotoHandle } from './PhotoScene'
import css from './aisle.module.css'

/** What you get, in the order you pass it on the way in. */
const SIGNS = ['Play all 24 cabinets', 'Tokens and food are in the price', 'Your host stays with you', 'This could be your party']

/*
  One walk through the door, in public/photos/tunnel: 0 is the front of the arcade, 1 is the hallway cut from the
  same photo 2.84 times closer, so the two line up when the camera gets there, and 2 is a cabinet inside.
*/
const CLOSER = 2.84
const IN = 0.5
const DEEP = 0.78
const zoomAt = (p: number) => CLOSER ** (p / IN)
const walk: Path = (i, p) => (i === 0 ? { zoom: zoomAt(p) } : i === 1 ? { zoom: Math.max(1, zoomAt(p) / CLOSER) } : { z: 0.5 * (p - 0.7), zoom: 1.1 })
const photoAt = (p: number) => (p < IN ? 0 : p < DEEP ? Math.min(1, (p - IN) / 0.04) : 1 + Math.min(1, (p - DEEP) / 0.08))

/** The opening: you walk down the neon hallway and up to a cabinet as you scroll. */
export default function Aisle() {
  const track = useRef<HTMLElement>(null)
  const stage = useRef<HTMLDivElement>(null)
  const scene = useRef<PhotoHandle>(null)

  const [sign, setSign] = useState(-1)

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
      scene.current?.to(photoAt(p), p)
      setSign(p < 0.28 ? -1 : Math.min(SIGNS.length - 1, Math.floor((p - 0.28) / 0.17)))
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
        <PhotoScene handle={scene} dir="tunnel" count={3} width={2000} height={1250} at={[0.68, 0.735]} atPhone={[0.482, 0.742]} aim path={walk} className={css.view} />
        <div className={css.copy}>
          <h1 className={css.title}>Neon Arcade</h1>
          <p className={css.lead}>Private arcade parties in Sacramento for 10 to 150 people, from $18 a guest.</p>
        </div>
        <div className={css.actions}>
          <a href="#book" className="btn btn-hot">Price your party</a>
          <a href="#packages" className="btn btn-line">See the packages</a>
        </div>
        <ul className={css.signs}>
          {SIGNS.map((s, i) => (
            <li key={s} data-on={i === sign || undefined}>{s}</li>
          ))}
        </ul>
      </div>
    </section>
  )
}
