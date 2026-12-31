/** Draws a game's 12 by 10 picture from its left half. */
export default function PixelArt({ art, color, className }: { art: string[]; color: string; className?: string }) {
  let d = ''
  art.forEach((half, y) => {
    const row = half + [...half].reverse().join('')
    for (const m of row.matchAll(/#+/g)) d += `M${m.index} ${y}h${m[0].length}v1h-${m[0].length}z`
  })
  return (
    <svg viewBox="0 0 12 10" className={className} aria-hidden="true" shapeRendering="crispEdges">
      <path d={d} fill={color} />
    </svg>
  )
}
