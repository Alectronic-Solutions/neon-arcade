import Link from 'next/link'
import Hours from './Hours'

const LINKS = [
  ['Packages', '/#packages'], ['Price your party', '/#book'], ['Games', '/#games'], ['How a party runs', '/#gallery'], ['Contact', '/contact'],
]
const LEGAL = [['Privacy', '/privacy'], ['Terms', '/terms'], ['Cookies', '/cookies'], ['Accessibility', '/accessibility']]

export default function Footer() {
  return (
    <footer className="border-t-2 border-neon-cyan bg-arcade-surface pb-10 pt-14">
      <div className="wrap grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1.2fr]">
        <div>
          <p className="sign-text text-4xl">Neon Arcade</p>
          <address className="mt-5 not-italic leading-relaxed text-arcade-soft">
            412 Retro Row, Sacramento, CA 95814<br />
            Garage next door, entrance on 4th St<br />
            <a className="link" href="tel:+19165550143">(916) 555-0143</a><br />
            <a className="link" href="mailto:hello@neonarcade.example">hello@neonarcade.example</a>
          </address>
        </div>
        <nav aria-label="Footer">
          <ul>
            {LINKS.map(([l, h]) => <li key={h}><Link href={h} className="inline-block py-1.5 text-arcade-soft hover:text-white">{l}</Link></li>)}
          </ul>
        </nav>
        <Hours />
      </div>
      <div className="wrap mt-12 flex flex-wrap gap-x-6 gap-y-2 text-sm text-arcade-soft">
        {LEGAL.map(([l, h]) => <Link key={h} href={h} className="py-1 hover:text-white">{l}</Link>)}
        <button type="button" data-ask className="py-1 hover:text-white">Ask a question</button>
        <a href="https://alectronicsolutions.com" className="py-1 hover:text-white">Site by Alectronic Solutions</a>
        <span className="py-1">Opening photos by Element5 Digital and Dan Butler, from Pexels</span>
      </div>
    </footer>
  )
}
