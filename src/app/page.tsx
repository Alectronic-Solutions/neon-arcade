import Navbar from "@/components/Navbar";
import Aisle from "@/components/Aisle";
import { OpeningVideo } from '@/components/OpeningVideo'
import Parties from "@/components/Parties";
import Games from "@/components/Games";
import PartyClock from "@/components/PartyClock";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";
import { partyPackages, faqItems } from "@/data/arcade";
import { SITE_URL } from "@/lib/site";

const offerCatalogJsonLd = {
  "@context": "https://schema.org",
  "@type": "OfferCatalog",
  name: "Neon Arcade Party Packages",
  url: `${SITE_URL}/#packages`,
  itemListElement: partyPackages.map((pkg) => ({
    "@type": "Offer",
    name: pkg.name,
    description: pkg.tagline,
    url: `${SITE_URL}/#packages`,
    priceCurrency: "USD",
    price: pkg.priceFlat > 0 ? pkg.priceFlat : pkg.pricePerGuest,
    priceSpecification: {
      "@type": "UnitPriceSpecification",
      price: pkg.pricePerGuest,
      priceCurrency: "USD",
      unitText: "per guest",
      referenceQuantity: {
        "@type": "QuantitativeValue",
        minValue: pkg.minGuests,
        maxValue: pkg.maxGuests,
      },
    },
    availability: "https://schema.org/InStock",
    itemOffered: {
      "@type": "Service",
      name: pkg.name,
      description: pkg.tagline,
    },
  })),
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqItems.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  })),
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(offerCatalogJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <Navbar />
      <main id="main-content">
        <section className="opening" aria-labelledby="hero-heading">
          <OpeningVideo />
          <div className="opening-words">
            <h1 id="hero-heading" className="opening-title">Neon Arcade</h1>
            <div className="mt-6 flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
              <p className="max-w-[30rem] text-lg leading-relaxed md:text-xl md:leading-relaxed">
                Private arcade parties in Sacramento for 10 to 150 people, from $18 a guest.
              </p>
              <div className="flex flex-wrap gap-3">
                <a href="#book" className="btn btn-hot">Price your party</a>
                <a href="#packages" className="btn btn-line">See the packages</a>
              </div>
            </div>
          </div>
        </section>
        <div className="follow">
          <Aisle />
        </div>
        <Parties />
        <PartyClock />
        <Games />
        <FAQ />
      </main>
      <Footer />
    </>
  );
}
