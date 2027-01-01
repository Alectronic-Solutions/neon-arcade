import type { Metadata } from 'next'
import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import Hours from '@/components/Hours'
import Block3D from '@/components/Block3D'

const TITLE = 'Contact'
const DESCRIPTION = 'Get in touch with Neon Arcade for booking questions, group rates, or general inquiries about our private arcade venue in Sacramento, CA.'

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: 'contact' },
  openGraph: { title: TITLE, description: DESCRIPTION, url: 'contact', images: ['og-image.jpg'] },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION, images: ['og-image.jpg'] },
}

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main id="main-content">
        <div className="wrap grid gap-10 pb-16 pt-32 sm:pt-40 lg:grid-cols-[1.2fr_1fr] lg:gap-20">
          <div>
            <h1 className="h1">Look for the pink door</h1>
            <address className="mt-6 text-xl not-italic leading-relaxed">412 Retro Row, Sacramento, CA 95814</address>
            <p className="mt-2 max-w-md text-arcade-soft">The garage is next door. Drive in on 4th St, walk around the corner and you&apos;re here.</p>
          </div>
          <div className="lg:pt-3">
            <a href="tel:+19165550143" className="block font-mono text-3xl font-bold text-neon-yellow sm:text-4xl">(916) 555-0143</a>
            <a href="mailto:hello@neonarcade.example" className="link mt-3 inline-block text-lg">hello@neonarcade.example</a>
            <p className="mt-5 max-w-md text-arcade-soft">Planning a party? The <Link href="/#book" className="link">party pricer</Link> gives you a number and the days that fit.</p>
          </div>
        </div>
        <Block3D />
        <section className="wrap grid gap-10 py-20 sm:py-28 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
          <h2 className="h2">When we&apos;re open</h2>
          <Hours parties />
        </section>
      </main>
      <Footer />
    </>
  )
}
