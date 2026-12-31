'use client'

import { useEffect, useRef, useState } from 'react'
import { games } from '@/data/arcade'

const W = 160
const H = 200
const BIN = 30
const rockets = games[0]
type Rock = { x: number; y: number; r: number; v: number; good: boolean }

/** Comet Janitor: move the bin, catch the comets, dodge the red ones. Runs only while someone is playing. */
export default function CometGame() {
  const canvas = useRef<HTMLCanvasElement>(null)
  const x = useRef(W / 2)
  const keys = useRef({ left: false, right: false })
  const [mode, setMode] = useState<'ready' | 'playing' | 'over'>('ready')
  const [score, setScore] = useState(0)
  const [lives, setLives] = useState(3)
  const [best, setBest] = useState(0)

  useEffect(() => {
    const g = canvas.current?.getContext('2d')
    if (!g) return
    const stars = Array.from({ length: 34 }, (_, i) => [(i * 47) % W, (i * 71) % H])
    let rocks: Rock[] = []
    let points = 0
    let left = 3
    let wait = 0
    let last = 0
    let frame = 0

    const draw = () => {
      g.fillStyle = '#05040c'
      g.fillRect(0, 0, W, H)
      g.fillStyle = '#5c57a0'
      for (const [sx, sy] of stars) g.fillRect(sx, sy, 1, 1)
      for (const r of rocks) {
        g.fillStyle = r.good ? '#FFE600' : '#FF3D6E'
        g.fillRect(Math.round(r.x - r.r), Math.round(r.y - r.r), r.r * 2, r.r * 2)
        g.globalAlpha = 0.4
        g.fillRect(Math.round(r.x - r.r / 2), Math.round(r.y - r.r * 3.4), r.r, r.r * 2)
        g.globalAlpha = 1
      }
      const b = Math.round(x.current)
      g.fillStyle = '#00F0FF'
      g.fillRect(b - BIN / 2, H - 20, 3, 14)
      g.fillRect(b + BIN / 2 - 3, H - 20, 3, 14)
      g.fillRect(b - BIN / 2, H - 9, BIN, 3)
    }
    draw()
    if (mode !== 'playing') {
      g.fillStyle = rockets.color
      rockets.art.forEach((half, y) => [...half, ...[...half].reverse()].forEach((c, i) => c === '#' && g.fillRect(44 + i * 6, 46 + y * 6, 6, 6)))
      return
    }

    const step = (now: number) => {
      const dt = Math.min(0.04, (now - (last || now)) / 1000)
      last = now
      const dir = Number(keys.current.right) - Number(keys.current.left)
      x.current = Math.min(W - BIN / 2, Math.max(BIN / 2, x.current + dir * 170 * dt))
      wait -= dt
      if (wait <= 0) {
        wait = Math.max(0.32, 0.95 - points * 0.02)
        rocks.push({ x: 10 + Math.random() * (W - 20), y: -8, r: 4, v: 62 + points * 2.4 + Math.random() * 25, good: Math.random() > 0.22 })
      }
      rocks = rocks.filter((r) => {
        r.y += r.v * dt
        const caught = r.y > H - 20 && r.y < H - 4 && Math.abs(r.x - x.current) < BIN / 2 + 3
        const missed = r.y > H + 6
        if (caught && r.good) setScore(++points)
        if ((caught && !r.good) || (missed && r.good)) setLives(--left)
        return !caught && !missed
      })
      draw()
      if (left <= 0) {
        setBest((b) => Math.max(b, points))
        setMode('over')
        return
      }
      frame = requestAnimationFrame(step)
    }
    frame = requestAnimationFrame(step)
    return () => cancelAnimationFrame(frame)
  }, [mode])

  function start() {
    setScore(0)
    setLives(3)
    x.current = W / 2
    keys.current = { left: false, right: false }
    setMode('playing')
    canvas.current?.focus({ preventScroll: true })
  }
  function onKey(e: React.KeyboardEvent, down: boolean) {
    if (mode !== 'playing') return
    const side = e.key === 'ArrowLeft' ? 'left' : e.key === 'ArrowRight' ? 'right' : null
    if (!side) return
    e.preventDefault()
    keys.current[side] = down
  }

  return (
    <div className="cabinet">
      <p className="cabinet-top">Comet Janitor</p>
      <div className="relative bg-black p-3 sm:p-4">
        <p className="flex justify-between pb-2 font-mono text-sm" aria-hidden="true">
          <span>Score {score}</span><span className="text-neon-yellow">Best {best}</span><span>Lives {Math.max(0, lives)}</span>
        </p>
        <canvas
          ref={canvas} width={W} height={H} tabIndex={mode === 'playing' ? 0 : -1}
          role="img" aria-label="Comet Janitor. Move the bin with the left and right arrow keys, or drag."
          className="block w-full touch-pan-y [image-rendering:pixelated]"
          onKeyDown={(e) => onKey(e, true)} onKeyUp={(e) => onKey(e, false)}
          onBlur={() => { keys.current = { left: false, right: false } }}
          onPointerMove={(e) => {
            const r = e.currentTarget.getBoundingClientRect()
            x.current = Math.min(W - BIN / 2, Math.max(BIN / 2, ((e.clientX - r.left) / r.width) * W))
          }}
        />
        {mode !== 'playing' && (
          <div className="absolute inset-x-0 bottom-0 grid justify-items-center gap-4 px-6 pb-10 text-center">
            <p role="status" className="max-w-[17rem]">
              {mode === 'over' ? `You swept up ${score}.` : 'Catch the yellow comets. Leave the red ones. Drag, or use the arrow keys.'}
            </p>
            <button type="button" onClick={start} className="btn btn-hot">{mode === 'over' ? 'Play again' : 'Drop a token'}</button>
          </div>
        )}
      </div>
      <div className="cabinet-panel" aria-hidden="true"><i /><b /><b /><b /></div>
    </div>
  )
}
