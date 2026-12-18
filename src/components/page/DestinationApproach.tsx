import { Cells, Section } from "@/components/page/Cells";

/** The old Destinations page's "Our approach", word for word. */
const APPROACH = [
  {
    title: "Curated Selection",
    text: "We work in destinations where we have trusted partners and local expertise. Quality over quantity.",
  },
  {
    title: "Flexible Planning",
    text: "Single destination or multi-country journey, experiences match your interests and travel style.",
  },
  {
    title: "Local Expertise",
    text: "Local partners and guides providing authentic insights and exclusive access.",
  },
];

export function DestinationApproach() {
  return (
    <Section id="approach" label="Our approach" title="Transparent value. Total inspiration.">
      <Cells cols={3} numbered items={APPROACH} />
    </Section>
  );
}
