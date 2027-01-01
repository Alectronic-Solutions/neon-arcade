import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

export function LegalSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="grid gap-x-12 gap-y-3 border-t border-white/20 py-8 md:grid-cols-[14rem_1fr]">
      <h2 className="text-lg font-extrabold leading-snug">{title}</h2>
      <div className="max-w-prose space-y-4 leading-relaxed text-arcade-soft">{children}</div>
    </section>
  )
}

export default function LegalPageLayout({ title, intro, children }: { title: string; intro?: string; children: React.ReactNode }) {
  return (
    <>
      <Navbar />
      <main id="main-content" className="wrap pb-24 pt-32 sm:pt-40">
        <h1 className="h1" style={{ fontSize: 'clamp(2.1rem, 8vw, 5.5rem)' }}>{title}</h1>
        {intro && <p className="mb-14 mt-6 max-w-prose text-lg leading-relaxed text-arcade-soft">{intro}</p>}
        {children}
      </main>
      <Footer />
    </>
  )
}
