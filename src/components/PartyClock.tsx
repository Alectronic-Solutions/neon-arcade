import { games, partyClock } from '@/data/arcade'
import PixelArt from './PixelArt'
import css from './alive.module.css'

const janitor = games[0]

export default function PartyClock() {
  return (
    <section id="gallery" className="bg-[#2b0b36] py-20 sm:py-28">
      <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h2 className="h2">Three hours, start to finish</h2>
          <p className="mt-5 max-w-md text-lg text-[#e3cfee]">This is a High Roller party. You don&apos;t have to run any of it.</p>
        </div>
        <div className={css.party}>
          <span aria-hidden className={css.lane} />
          <span aria-hidden className={css.rail}>
            <span className={css.ship}><PixelArt art={janitor.art} color={janitor.color} /></span>
          </span>
        <ol>
          {partyClock.map((s) => (
            <li key={s.at} className="grid grid-cols-[5rem_1fr] gap-4 border-t border-white/20 py-6 sm:grid-cols-[8rem_1fr]">
              <span className="font-mono text-2xl font-bold leading-none text-neon-yellow sm:text-4xl">{s.at}</span>
              <div>
                <h3 className="text-xl font-extrabold leading-tight">{s.title}</h3>
                <p className="mt-2 text-[#e3cfee]">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
        </div>
      </div>
    </section>
  )
}
