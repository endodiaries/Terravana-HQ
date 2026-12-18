import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRightIcon } from "@/components/icons";
import { HowItWorks } from "@/components/home/HowItWorks";
import { Cells, Section } from "@/components/page/Cells";
import { PageIntro } from "@/components/page/PageIntro";
import { PLAN_TRIP_HREF } from "@/lib/site";

export const metadata: Metadata = {
  title: "How it works",
  description:
    "Vision, strategy, curation, execution, journey: how Terravana plans your trip, from the first conversation to a complete travel package.",
  alternates: { canonical: "/how-it-works" },
};

/** The old site's detailed process and results, word for word. */
const DETAIL = [
  {
    title: "Initial Consultation",
    text: "A detailed conversation to understand your travel vision, preferences, budget, timeline, and any special requirements.",
  },
  {
    title: "Research & Curation",
    text: "Our team researches destinations, accommodations, and experiences. We curate options matching your preferences.",
  },
  {
    title: "Refinement & Confirmation",
    text: "We refine details based on your feedback, answer questions, and make adjustments. Then proceed with bookings.",
  },
  {
    title: "Travel Package Delivery",
    text: "A comprehensive travel package with all confirmations, documentation, and itineraries, clearly organized.",
  },
];

const RESULT = [
  { title: "Clarity", text: "Clear communication, organized information, and zero surprises." },
  { title: "Confidence", text: "Professional support, trusted partners, and meticulous attention to detail." },
  { title: "Intention", text: "Every aspect designed to align with your goals and travel style." },
];

export default function HowItWorksPage() {
  return (
    <>
      <PageIntro
        crumbs={[{ label: "How it works" }]}
        label="The process"
        title="How it works"
        intro="Simple. Visual. Calm. Remove friction from your travel planning."
      >
        <Link href={PLAN_TRIP_HREF} className="btn btn-sun">
          Begin Your Journey
          <ArrowRightIcon className="size-4" />
        </Link>
      </PageIntro>

      <HowItWorks title="Five steps to extraordinary" showLink={false} />

      <Section id="in-detail" label="In detail" title="The Terravana process">
        <Cells cols={4} numbered items={DETAIL} />
      </Section>

      <Section id="result" label="The result" title="What you get">
        <Cells cols={3} items={RESULT} />
      </Section>
    </>
  );
}
