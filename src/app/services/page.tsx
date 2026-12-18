import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRightIcon } from "@/components/icons";
import { ServicesGrid } from "@/components/home/ServicesGrid";
import { Cells, Section } from "@/components/page/Cells";
import { PageIntro } from "@/components/page/PageIntro";
import { getServices } from "@/lib/content";
import { PLAN_TRIP_HREF, START_APPLICATION_HREF } from "@/lib/site";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Flight booking, hotel reservations, visa processing and travel planning, plus corporate travel, concierge support and more. Everything Terravana does, clearly explained.",
  alternates: { canonical: "/services" },
};

/** Where the other services lead. */
const MORE_HREF: Record<string, { href: string; label: string }> = {
  "corporate-group-travel": { href: "/corporate", label: "Corporate & private" },
  "concierge-on-trip-support": { href: "/contact?service=travel-planning", label: "Ask about concierge" },
  "lifestyle-experience-design": { href: "/experiences", label: "See experiences" },
  "custom-requests": { href: "/contact?service=custom", label: "Make a request" },
  "travel-insurance": { href: "/contact?service=other", label: "Ask about cover" },
};

export default async function ServicesPage() {
  const [main, more] = await Promise.all([getServices("main"), getServices("more")]);

  return (
    <>
      <PageIntro
        crumbs={[{ label: "Services" }]}
        label="What we do"
        title="Everything Terravana does, clearly explained"
        intro="From visas to experiences, we handle it all. Everything you need for seamless travel, under one roof."
      >
        <Link href={PLAN_TRIP_HREF} className="btn btn-sun">
          Plan Your Trip
          <ArrowRightIcon className="size-4" />
        </Link>
        <Link href={START_APPLICATION_HREF} className="btn btn-ghost">
          Start Your Application
        </Link>
      </PageIntro>

      <h2 className="sr-only">Main services</h2>
      <ServicesGrid services={main} intro={false} />

      <Section id="more-services" label="And more" title="Support for every part of the journey">
        <Cells
          cols={3}
          numbered
          startAt={5}
          items={more.map((s) => ({
            title: s.title,
            text: s.summary,
            href: MORE_HREF[s.slug]?.href,
            linkLabel: MORE_HREF[s.slug]?.label,
          }))}
        />
      </Section>
    </>
  );
}
