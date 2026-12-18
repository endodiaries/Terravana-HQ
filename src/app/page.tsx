import Link from "next/link";
import { ArrowRightIcon } from "@/components/icons";
import { PLAN_TRIP_HREF, START_APPLICATION_HREF, whatsappLink } from "@/lib/site";

/**
 * Temporary homepage for phase 1, so the header, footer and buttons can be reviewed.
 * The full homepage (photo hero and every section in PLAN.md) is phase 3.
 */
export default function HomePage() {
  return (
    <section className="container-site py-20 md:py-32">
      <p className="eyebrow">Luxury Travel &amp; Lifestyle</p>
      <h1 className="mt-5 max-w-4xl text-5xl md:text-7xl lg:text-8xl">
        Travel made <span className="accent">easy</span>
      </h1>
      <p className="mt-6 max-w-xl text-lg text-muted">
        Premium lifestyle and travel solutions. From visa advisory to curated experiences, we handle your entire
        journey.
      </p>
      <div className="mt-10 flex flex-wrap gap-3">
        <Link href={PLAN_TRIP_HREF} className="btn btn-primary">
          Plan Your Trip
          <ArrowRightIcon className="size-4" />
        </Link>
        <Link href={START_APPLICATION_HREF} className="btn btn-dark">
          Start Your Application
        </Link>
        <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
          Speak to an Expert
        </a>
      </div>
    </section>
  );
}
