import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import DemoNotice from "./DemoNotice";
import "./globals.css";
import { SITE_URL } from "@/lib/site";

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

const TITLE = "Neon Arcade | Private Arcade Parties & Event Venue in Sacramento CA";
const DESCRIPTION =
  "Book Neon Arcade for private parties, corporate events, and birthday buyouts. Classic arcade cabinets, dedicated party hosts, and fully catered packages in Sacramento, CA.";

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
        url: "og-image.png",
        width: 1200,
        height: 630,
        alt: "Neon Arcade — private arcade party venue in Sacramento, CA",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["og-image.png"],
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
      className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      suppressHydrationWarning
    >
      <head>
        <link rel="preconnect" href="https://images.unsplash.com" />
      </head>
      <body className="bg-arcade-bg text-arcade-white">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-100 focus:rounded focus:bg-neon-cyan focus:text-arcade-bg focus:font-mono focus:font-bold focus:tracking-widest focus:uppercase focus:text-sm focus:py-3 focus:px-5"
        >
          Skip to main content
        </a>
        {children}
        <DemoNotice />
      </body>
    </html>
  );
}
