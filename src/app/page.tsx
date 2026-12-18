import { AboutSection } from "@/components/home/AboutSection";
import { DestinationsGrid } from "@/components/home/DestinationsGrid";
import { Hero } from "@/components/home/Hero";
import { HowItWorks } from "@/components/home/HowItWorks";
import { PackagesBand } from "@/components/home/PackagesBand";
import { ServicesGrid } from "@/components/home/ServicesGrid";
import { Testimonials } from "@/components/home/Testimonials";
import { WhyTerravana } from "@/components/home/WhyTerravana";
import { getDestinations, getExperiences, getPackages, getServices, getStats, getTestimonials } from "@/lib/content";

/**
 * Homepage, laid out like vita-travel.webflow.io (owner, 19 Dec 2026) with Terravana's own content:
 * hero, what we do, who we are, destinations, travel + visa band, how it works, why Terravana,
 * client stories (only once real ones exist), then the footer's closing invitation.
 */
export default async function HomePage() {
  const [services, destinations, packages, experiences, stats, testimonials] = await Promise.all([
    getServices("main"),
    getDestinations(),
    getPackages(),
    getExperiences(),
    getStats(),
    getTestimonials(),
  ]);

  return (
    <>
      <Hero />
      <ServicesGrid services={services} />
      <AboutSection stats={stats} />
      <DestinationsGrid destinations={destinations} />
      <PackagesBand packages={packages.filter((p) => p.category === "travel-visa").slice(0, 3)} />
      <HowItWorks />
      <WhyTerravana experiences={experiences} />
      <Testimonials items={testimonials} />
    </>
  );
}
