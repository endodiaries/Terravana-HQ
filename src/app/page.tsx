import type { Metadata } from "next";
import { AboutSection } from "@/components/home/AboutSection";
import { DestinationsGrid } from "@/components/home/DestinationsGrid";
import { Hero } from "@/components/home/Hero";
import { HowItWorks } from "@/components/home/HowItWorks";
import { JournalTeaser } from "@/components/home/JournalTeaser";
import { PackagesBand } from "@/components/home/PackagesBand";
import { ServicesGrid } from "@/components/home/ServicesGrid";
import { Testimonials } from "@/components/home/Testimonials";
import { WhyTerravana } from "@/components/home/WhyTerravana";
import { SITE, SITE_URL, SOCIAL_LINKS } from "@/lib/site";
import { getDestinations, getExperiences, getPackages, getPosts, getServices, getStats, getTestimonials } from "@/lib/content";

export const metadata: Metadata = { alternates: { canonical: "/" } };

/**
 * Homepage, laid out like vita-travel.webflow.io (owner, 19 Dec 2026) with Terravana's own content:
 * hero, what we do, who we are, destinations, travel + visa band, how it works, why Terravana,
 * client stories and the latest articles (only once real ones exist), then the footer's closing invitation.
 */
export default async function HomePage() {
  const [services, destinations, packages, experiences, stats, testimonials, posts] = await Promise.all([
    getServices("main"),
    getDestinations(),
    getPackages(),
    getExperiences(),
    getStats(),
    getTestimonials(),
    getPosts(3),
  ]);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "TravelAgency",
    name: SITE.name,
    legalName: SITE.legalName,
    description: SITE.description,
    url: SITE_URL,
    logo: `${SITE_URL}/brand/logo-light.png`,
    image: `${SITE_URL}/opengraph-image.jpg`,
    email: SITE.email,
    telephone: SITE.whatsappDisplay.replace(/\s/g, ""),
    openingHoursSpecification: [
      { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"], opens: "09:00", closes: "18:00" },
    ],
    sameAs: SOCIAL_LINKS.map((l) => l.href),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <Hero />
      <ServicesGrid services={services} />
      <AboutSection stats={stats} />
      <DestinationsGrid destinations={destinations} />
      <PackagesBand packages={packages.filter((p) => p.category === "travel-visa").slice(0, 3)} />
      <HowItWorks />
      <WhyTerravana experiences={experiences} />
      <Testimonials items={testimonials} />
      <JournalTeaser posts={posts} />
    </>
  );
}
