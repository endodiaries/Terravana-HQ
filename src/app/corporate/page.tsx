import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon } from "@/components/icons";
import { Cells, Section } from "@/components/page/Cells";
import { PageIntro } from "@/components/page/PageIntro";
import { WidePhoto } from "@/components/page/WidePhoto";
import { PAGE_PHOTOS } from "@/lib/photos";

export const metadata: Metadata = {
  title: "Corporate & private",
  description:
    "Corporate retreats, team bonding, executive travel and offsite planning, plus VIP travel, family vacations and honeymoons for private clients.",
  alternates: { canonical: "/corporate" },
};

const CORPORATE_HREF = "/contact?service=corporate";

/** The old site's corporate services, word for word. */
const CORPORATE = [
  {
    title: "Corporate Retreats",
    text: "Plan and execute retreats that achieve your objectives. We handle all logistics.",
    list: ["Venue selection and booking", "Team activity coordination", "Group travel logistics", "Corporate visa support"],
  },
  {
    title: "Team Bonding",
    text: "Experiences that bring teams together, adventure, culture, and connection.",
    list: ["Customized team activities", "Group experience design", "Logistics coordination", "Flexible group planning"],
  },
  {
    title: "Executive Travel",
    text: "Premium planning for executives. Seamless, efficient, and comfortable.",
    list: ["Business visa support", "Premium accommodation", "Priority support", "Efficient logistics"],
  },
  {
    title: "Offsite Planning",
    text: "Complete offsite event coordination. Venue, transport, activities, and logistics.",
    list: ["Venue research and booking", "Complete logistics management", "Activity and experience design", "On-site coordination"],
  },
];

const PRIVATE = [
  { title: "VIP Travel", text: "Exclusive experiences with premium service and personalized attention." },
  { title: "Family Vacations", text: "Family-friendly planning for all ages. Creating lasting memories." },
  { title: "Honeymoons", text: "Romantic getaways designed for couples. Intimate and unforgettable." },
  { title: "Special Occasions", text: "Anniversaries, birthdays, graduations, journeys that honor your moments." },
  { title: "Luxury Getaways", text: "Premium travel with luxury accommodations and exclusive access." },
  { title: "Custom", text: "Completely bespoke. No templates. Your ideal journey, realized." },
];

const APPROACH = [
  { title: "Quiet Confidence", text: "Premium service without hype. Our work speaks through consistent excellence." },
  { title: "No Pressure", text: "Consultative approach. You decide at your own pace, with full clarity." },
  { title: "Professional Excellence", text: "Every interaction reflects our commitment to excellence and satisfaction." },
  { title: "Long-Term Relationships", text: "Trust, reliability, and consistent delivery of exceptional experiences." },
];

export default function CorporatePage() {
  const jet = PAGE_PHOTOS.corporate;
  const couple = PAGE_PHOTOS.couple;

  return (
    <>
      <PageIntro
        crumbs={[{ label: "Corporate & private" }]}
        label="Corporate & private"
        title="Quiet confidence. No hype."
        intro="Premium travel solutions for organizations and private clients."
      >
        <Link href={CORPORATE_HREF} className="btn btn-sun">
          Talk to us
          <ArrowRightIcon className="size-4" />
        </Link>
      </PageIntro>

      <WidePhoto src={jet.src} alt={jet.alt} priority />

      <Section
        id="corporate-services"
        label="Corporate"
        title="Corporate services"
        intro="Travel solutions designed for organizations, executives, and teams."
      >
        <Cells cols={4} items={CORPORATE} />
      </Section>

      <Section
        id="private-clients"
        label="Private clients"
        title="Personalized travel"
        intro="For individuals, families, and couples seeking premium experiences."
      >
        <div className="container-site mb-12 md:mb-16">
          <div className="aspect-[4/3] overflow-hidden sm:aspect-[16/9] lg:aspect-[21/9]">
            <Image
              src={couple.src}
              alt={couple.alt}
              placeholder="blur"
              sizes="(min-width: 1440px) 1360px, 100vw"
              className="size-full object-cover"
            />
          </div>
        </div>
        <Cells cols={3} items={PRIVATE} />
      </Section>

      <Section id="approach" label="Our approach" title="How we work">
        <Cells cols={4} numbered items={APPROACH} />
      </Section>
    </>
  );
}
