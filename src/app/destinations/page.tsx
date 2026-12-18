import type { Metadata } from "next";
import Link from "next/link";
import { DestinationsGrid } from "@/components/home/DestinationsGrid";
import { ArrowRightIcon } from "@/components/icons";
import { DestinationApproach } from "@/components/page/DestinationApproach";
import { PageIntro } from "@/components/page/PageIntro";
import { getDestinations } from "@/lib/content";
import { PLAN_TRIP_HREF } from "@/lib/site";

export const metadata: Metadata = {
  title: "Destinations",
  description:
    "Africa, Europe, the Middle East, island destinations, Asia and the Americas: discover where Terravana curates exceptional travel experiences, with starting prices.",
  alternates: { canonical: "/destinations" },
};

export default async function DestinationsPage() {
  const destinations = await getDestinations();

  return (
    <>
      <PageIntro
        crumbs={[{ label: "Destinations" }]}
        label="Explore"
        title="Destinations"
        intro="Inspiration and exploration. Discover where we curate exceptional travel experiences."
      >
        <Link href={PLAN_TRIP_HREF} className="btn btn-sun">
          Start Planning
          <ArrowRightIcon className="size-4" />
        </Link>
      </PageIntro>

      <DestinationsGrid destinations={destinations} intro={false} headingLevel="h2" />

      <DestinationApproach />
    </>
  );
}
