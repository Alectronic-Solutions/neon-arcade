import type { Game } from '@/data/arcade'
import PixelArt from './PixelArt'
import css from './aisle.module.css'

const W = 150
const D = 150
const H = 350
/** Side view of a cabinet: how far forward and how high each corner is. */
const CORNERS: [number, number][] = [
  [118, 350], [126, 300], [62, 290], [88, 196], [150, 172], [146, 150], [115, 140], [115, 0],
]
const PARTS = ['marquee', 'under', 'screen', 'panel', 'lip', 'under', 'front'] as const
const OUTLINE = [[0, 350], ...CORNERS, [0, 0]].map(([d, y]) => `${d},${H - y}`).join(' ')

/** One arcade cabinet in CSS 3D. It stands against the left or right wall and faces the aisle. */
export default function Cabinet3D({ game, side, aisle, z, floor }: { game: Game; side: -1 | 1; aisle: number; z: number; floor: number }) {
  return (
    <div className={css.item} style={{ '--c': game.color } as React.CSSProperties}>
      <svg
        className={css.side}
        width={D}
        height={H}
        viewBox={`0 0 ${D} ${H}`}
        style={{ transform: `translate3d(${side === -1 ? -aisle - D : aisle}px, ${floor - H}px, ${z + W / 2}px) scaleX(${-side})` }}
      >
        <polygon points={OUTLINE} fill="#17142f" stroke={game.color} strokeWidth="2.5" />
        <path d={`M8 ${H - 20}L60 ${H - 175}L8 ${H - 235}z`} fill={game.color} opacity=".32" />
        <path d={`M8 ${H - 60}L40 ${H - 172}L8 ${H - 205}z`} fill={game.color} opacity=".6" />
      </svg>
      {PARTS.map((part, i) => {
        const [d1, y1] = CORNERS[i]
        const [d2, y2] = CORNERS[i + 1]
        const long = Math.hypot(d2 - d1, y2 - y1)
        const lean = (Math.atan2(d2 - d1, y1 - y2) * 180) / Math.PI
        return (
          <div
            key={i}
            className={`${css.plane} ${css[part]}`}
            style={{
              width: W,
              height: long + 0.5,
              transform: `translate3d(${side * (aisle + D - d1) - W / 2}px, ${floor - y1}px, ${z}px) rotateY(${-side * 90}deg) rotateX(${lean}deg)`,
            }}
          >
            {part === 'marquee' && <span>{game.name}</span>}
            {part === 'screen' && <PixelArt art={game.art} color={game.color} />}
          </div>
        )
      })}
    </div>
  )
}
