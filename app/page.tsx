import NavBar from "./components/NavBar";
import HeroSection from "./components/HeroSection";
import PullQuote from "./components/PullQuote";
import ServicesSection from "./components/ServicesSection";
import PhotoGallery from "./components/PhotoGallery";
import ProcessSection from "./components/ProcessSection";
import TestimonialsSection from "./components/TestimonialsSection";
import AboutSection from "./components/AboutSection";
import ServiceAreaSection from "./components/ServiceAreaSection";
import FAQSection from "./components/FAQSection";
import ContactSection from "./components/ContactSection";
import FooterSection from "./components/FooterSection";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Powerline Interiors",
  description:
    "Hamilton-area painter serving Burlington, Ancaster, and surrounding communities. Specialty in interior painting, high ceilings, exterior painting, fence staining, soffit painting, and new construction. Owner Jonah takes on the challenging jobs other painters decline.",
  telephone: "+1-905-379-8338",
  url: "https://powerline-interiors.vercel.app",
  areaServed: [
    "Hamilton, ON",
    "Burlington, ON",
    "Ancaster, ON",
    "Dundas, ON",
    "Stoney Creek, ON",
    "Waterdown, ON",
    "Oakville, ON",
    "Grimsby, ON",
  ],
  openingHours: "Mo-Fr 08:00-18:00",
  image:
    "https://lh3.googleusercontent.com/gps-cs-s/APNQkAHJw0vRRZ2ecZXhS0dhyUSDszhF5MZFYz92NWGyANF-vT7z14ps3_kjUjNEC1nKaGlur_OTPHYH1FPZtxESNw1G0zbZOJCVEoaE7xWJGR5GITirdJJm50tUL0KJXJyMwfMzZVc=w800-h600-k-no",
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.7",
    reviewCount: "28",
    bestRating: "5",
  },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Painting Services",
    itemListElement: [
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Interior Painting" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Exterior Painting" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Fence Staining" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Soffit Painting" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "New Construction Painting" } },
    ],
  },
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <NavBar />
      <main>
        <HeroSection />
        <PullQuote />
        <ServicesSection />
        <PhotoGallery />
        <ProcessSection />
        <TestimonialsSection />
        <AboutSection />
        <ServiceAreaSection />
        <FAQSection />
        <ContactSection />
      </main>
      <FooterSection />
    </>
  );
}
