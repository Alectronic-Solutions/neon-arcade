import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Tilt_Neon } from "next/font/google";
import DemoNotice from "./DemoNotice";
import { DemoChat } from "@/components/DemoChat";
import "./globals.css";
import "./reveal.css";
import "./lines.css";
import "./scroll.css";
import { SITE_URL } from "@/lib/site";
import SampleBar, { SAMPLE_BAR_JS } from '@/components/SampleBar';
import ThankYou from '@/components/ThankYou';

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const tiltNeon = Tilt_Neon({
  variable: "--font-tilt",
  subsets: ["latin"],
  display: "swap",
});

const TITLE = "Neon Arcade | Private Arcade Parties & Event Venue in Sacramento CA";
const DESCRIPTION =
  "Book Neon Arcade for private parties, corporate events, and birthday buyouts. 24 cabinets, a host for your group and food in the price, in Sacramento, CA.";

export const viewport: Viewport = {
  themeColor: "#0B0A16",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(`${SITE_URL}/`),
  title: {
    default: TITLE,
    template: "%s | Neon Arcade",
  },
  description: DESCRIPTION,
  keywords: [
    "arcade party venue Sacramento",
    "private arcade rental",
    "birthday party arcade Sacramento",
    "retro arcade events California",
  ],
  alternates: {
    canonical: "./",
  },
  openGraph: {
    type: "website",
    siteName: "Neon Arcade",
    locale: "en_US",
    url: "./",
    title: TITLE,
    description: DESCRIPTION,
    images: [
      {
        url: "og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Neon Arcade, private arcade party venue in Sacramento, CA",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["og-image.jpg"],
  },
  // Fictional business: keep it out of search (see DemoNotice).
  robots: { index: false, follow: false },
  icons: {
    icon: "icon.svg",
    apple: "apple-icon.png",
  },
  manifest: "site.webmanifest",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${tiltNeon.variable} antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: SAMPLE_BAR_JS }} />
      </head>
      <body className="bg-arcade-bg text-arcade-white">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-100 focus:bg-neon-cyan focus:px-5 focus:py-3 focus:font-bold focus:text-arcade-bg"
        >
          Skip to main content
        </a>
        <SampleBar />
        {children}
        <DemoNotice />
        <ThankYou />
        <DemoChat
          site="neon-arcade"
          name="Neon Arcade"
          note="AI assistant for a fictional arcade. It can make mistakes, and it can't book your party."
          greeting="Party on the way? Tell me how many people and I'll tell you what fits."
          starters={["What does a party for 25 kids cost?", "Can I book a Friday?", "Is there parking?"]}
          base={process.env.NEXT_PUBLIC_BASE_PATH ?? ""}
          pages={{ "/contact": "the address and hours" }}
          theme={{
            "--chat-main": "#00F0FF",
            "--chat-on-main": "#0B0A16",
            "--chat-paper": "#15132B",
            "--chat-card": "#2A2550",
            "--chat-ink": "#F8F8FF",
            "--chat-line": "rgb(248 248 255 / 0.3)",
            "--chat-radius": "6px",
            "--chat-font": "var(--font-geist-sans)",
            "--chat-head-font": "var(--font-tilt)",
          }}
        />
      </body>
    </html>
  );
}
