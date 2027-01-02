import Link from 'next/link'
import type { Metadata } from 'next'
import LegalPageLayout, { LegalSection } from '@/components/LegalPageLayout'

const TITLE = 'Cookie Policy'
const DESCRIPTION = 'How Neon Arcade uses cookies on this website and how you can control them.'

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: 'cookies' },
  openGraph: { title: TITLE, description: DESCRIPTION, url: 'cookies', images: ['og-image.jpg'] },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION, images: ['og-image.jpg'] },
}

export default function CookiesPage() {
  return (
    <LegalPageLayout
      title="Cookie Policy"
      intro="This Cookie Policy covers cookies on this website and how to control them in your browser. It should be read together with our Privacy Policy."
    >
      <LegalSection title="What Is a Cookie">
        <p>
          A cookie is a small text file that a website stores on your device. Cookies help a site remember information about your visit, such as your preferences or the state of the page, between visits or as you browse.
        </p>
      </LegalSection>

      <LegalSection title="Cookies We Use">
        <p>
          This website sets no cookies. There are no analytics cookies, advertising cookies or tracking pixels.
        </p>
      </LegalSection>

      <LegalSection title="Controlling Cookies">
        <p>
          Most web browsers let you control or delete cookies through their settings. You can usually find these settings in the &ldquo;Privacy&rdquo; or &ldquo;Security&rdquo; section of your browser. Blocking them does not change how this website works.
        </p>
      </LegalSection>

      <LegalSection title="Future Changes">
        <p>
          If we begin using analytics or advertising cookies in the future, we will update this Cookie Policy and our Privacy Policy in advance to describe what is collected and how it is used.
        </p>
      </LegalSection>

      <LegalSection title="Contact Us">
        <p>
          Questions about this Cookie Policy can be sent to <a href="mailto:hello@neonarcade.example" className="link">hello@neonarcade.example</a>. See our <Link href="/privacy" className="link">Privacy Policy</Link> for more on how we handle information generally.
        </p>
      </LegalSection>
    </LegalPageLayout>
  )
}
