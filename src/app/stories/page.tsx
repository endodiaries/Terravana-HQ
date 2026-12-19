import type { Metadata } from "next";
import { Section } from "@/components/page/Cells";
import { PageIntro } from "@/components/page/PageIntro";
import { EmptyState } from "@/components/stories/EmptyState";
import { StoryList } from "@/components/stories/StoryList";
import { getTestimonials } from "@/lib/content";
import { PLAN_TRIP_HREF } from "@/lib/site";

export async function generateMetadata(): Promise<Metadata> {
  const stories = await getTestimonials();
  return {
    title: "Client stories",
    description: "Journeys and visa success stories from Terravana's clients, in their own words.",
    alternates: { canonical: "/stories" },
    // Kept out of search results until the first real story is published.
    ...(stories.length ? {} : { robots: { index: false } }),
  };
}

export default async function StoriesPage() {
  const stories = await getTestimonials();
  const visa = stories.filter((s) => s.kind === "visa");
  const travel = stories.filter((s) => s.kind !== "visa");

  return (
    <>
      <PageIntro
        crumbs={[{ label: "Client stories" }]}
        label="Client stories"
        title="Journeys and visa success stories"
        intro={stories.length ? "In our clients' own words." : undefined}
      />

      {!stories.length ? (
        <EmptyState text="Our first client stories are on their way. Yours could be one of them." href={PLAN_TRIP_HREF} label="Plan Your Trip" />
      ) : null}

      {travel.length ? (
        <Section id="travel-stories" label="Journeys" title="Travel stories">
          <StoryList items={travel} />
        </Section>
      ) : null}

      {visa.length ? (
        <Section id="visa-stories" label="Visa success" title="Visa success stories">
          <StoryList items={visa} />
        </Section>
      ) : null}
    </>
  );
}
