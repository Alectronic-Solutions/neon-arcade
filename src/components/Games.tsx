import { games } from '@/data/arcade'
import CometGame from './CometGame'
import PixelArt from './PixelArt'
import css from './alive.module.css'

export default function Games() {
  return (
    <section id="games" className="wrap py-20 sm:py-28">
      <h2 className="h2">Twelve games, two of each</h2>
      <p className="mt-4 max-w-xl text-lg text-arcade-soft">So nobody waits long, and there&apos;s always a rematch. One of them works right here.</p>
      <div className="mt-12 grid gap-12 lg:grid-cols-[23rem_1fr] lg:gap-16">
        <div className="lg:sticky lg:top-24 lg:self-start"><CometGame /></div>
        <ul className="grid content-start sm:grid-cols-2 sm:gap-x-10">
          {games.map((g) => (
            <li key={g.id} className="grid grid-cols-[4rem_1fr] items-start gap-5 border-t border-white/15 py-6">
              <PixelArt art={g.art} color={g.color} className={`${css.march} w-16`} />
              <div>
                <h3 className="text-lg font-extrabold leading-tight">{g.name}</h3>
                <p className="mt-1.5 text-arcade-soft">{g.line}</p>
                <p className="mt-2 font-mono text-sm" style={{ color: g.color }}>{g.kind}, {g.players}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
