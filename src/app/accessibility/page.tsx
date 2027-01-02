import type { Metadata } from 'next'
import LegalPageLayout, { LegalSection } from '@/components/LegalPageLayout'

const TITLE = 'Accessibility'
const DESCRIPTION = 'How the Neon Arcade website works with keyboards, screen readers and zoom, and who to tell when it does not.'

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: 'accessibility' },
  openGraph: { title: TITLE, description: DESCRIPTION, url: 'accessibility', images: ['og-image.jpg'] },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION, images: ['og-image.jpg'] },
}

export default function AccessibilityPage() {
  return (
    <LegalPageLayout
      title="Accessibility"
      intro="How this site works for everyone, and who to tell when it does not."
    >
      <LegalSection title="What we aim for">
        <p>Anyone should be able to price a party and ask for a date on this website. We build it to the Web Content Accessibility Guidelines (WCAG) 2.2, level AA. We check it with automated tools, by keyboard alone and in high contrast mode. People who use a screen reader every day have not tested it yet.</p>
      </LegalSection>
      <LegalSection title="How the site works">
        <p>Every page can be used with a keyboard alone. Text keeps strong contrast and can be enlarged to 200 percent. Pictures that carry information are described in words, and form errors are written out next to the field. If your device is set to reduce motion, the photos at the top of the page hold still.</p>
      </LegalSection>
      <LegalSection title="What still falls short">
        <p>The neon on this site is for looks. Nothing flashes, and no information depends on color alone. The chat assistant writes its own answers and can get things wrong. Everything it knows is also on the pages, so you never need it.</p>
      </LegalSection>
      <LegalSection title="Visiting us">
        <p>Arcades are loud and bright. Tell us when you book if someone needs a quieter start, cabinets with the sound down, a seat at a machine or a clear route for a wheelchair.</p>
      </LegalSection>
      <LegalSection title="Tell us">
        <p>If something on this site gets in your way, email hello@neonarcade.example or call (916) 555-0143. Tell us the page and what you were trying to do, and we will give you the same information another way while we fix it.</p>
      </LegalSection>
    </LegalPageLayout>
  )
}
