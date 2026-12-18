import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRightIcon } from "@/components/icons";
import { Cells, Section } from "@/components/page/Cells";
import { PageIntro } from "@/components/page/PageIntro";
import { PhotoCards } from "@/components/page/PhotoCards";
import { getExperiences } from "@/lib/content";
import { EXPERIENCE_PHOTOS } from "@/lib/photos";
import { PLAN_TRIP_HREF } from "@/lib/site";

export const metadata: Metadata = {
  title: "Experiences",
  description:
    "Luxury getaways, wellness retreats, cultural escapes, adventure and private group travel. Every Terravana experience is fully curated, flexible and personal.",
  alternates: { canonical: "/experiences" },
};

/** The old site's "What makes our experiences special", word for word. */
const DIFFERENCE = [
  { title: "Fully curated", text: "Every detail planned and vetted. No surprises, no compromises. Seamless from start to finish." },
  { title: "Flexible", text: "While we plan everything, we build in flexibility. Your journey adapts to your preferences." },
  { title: "Personal", text: "No templates, no shortcuts. Designed around you, your interests, and your travel style." },
];

export default async function ExperiencesPage() {
  const experiences = await getExperiences();

  return (
    <>
      <PageIntro
        crumbs={[{ label: "Experiences" }]}
        label="Explore"
        title="Experiences"
        intro="Every experience is fully curated, flexible, and personal. Showcasing the lifestyle."
      >
        <Link href={PLAN_TRIP_HREF} className="btn btn-sun">
          Start Planning
          <ArrowRightIcon className="size-4" />
        </Link>
      </PageIntro>

      <h2 className="sr-only">Our experiences</h2>
      <PhotoCards
        items={experiences.map((e) => ({
          title: e.name,
          text: e.summary,
          photo: EXPERIENCE_PHOTOS[e.slug],
          href: `/contact?service=travel-planning&interest=${encodeURIComponent(e.name)}`,
          linkLabel: "Plan this experience",
        }))}
      />

      <Section id="difference" label="The difference" title="What makes our experiences special">
        <Cells cols={3} numbered items={DIFFERENCE} />
      </Section>
    </>
  );
}
