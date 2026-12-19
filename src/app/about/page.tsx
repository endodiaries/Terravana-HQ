import type { Metadata } from "next";
import Link from "next/link";
import { SparkIcon } from "@/components/icons";
import { Cells, Section } from "@/components/page/Cells";
import { PageIntro } from "@/components/page/PageIntro";
import { PhotoCards } from "@/components/page/PhotoCards";
import { WidePhoto } from "@/components/page/WidePhoto";
import { PAGE_PHOTOS } from "@/lib/photos";
import { Typed } from "@/components/motion/Typed";

export const metadata: Metadata = {
  title: "About",
  description:
    "Terravana is a premium lifestyle and travel solutions brand focused on creating well-curated, stress-free travel experiences.",
  alternates: { canonical: "/about" },
};

/** The old site's About page, word for word. */
const PHILOSOPHY = [
  { title: "Travel differently", text: "Intentional travel that connects you with places, cultures, and experiences in meaningful ways. No rushed itineraries." },
  { title: "Intentional living", text: "Every journey reflects a commitment to choosing experiences that align with your values, interests, and aspirations." },
  { title: "Comfort & culture", text: "We combine the comfort you expect with authentic cultural experiences. Luxury and authenticity coexist." },
];

const VALUES = [
  { title: "Quality", text: "Uncompromising standards in every detail of your journey." },
  { title: "Detail", text: "Nothing is overlooked, every element is considered and perfected." },
  { title: "Calm Luxury", text: "Premium experiences without the noise. Quiet confidence in everything." },
  { title: "Trust", text: "Built on reliability, transparency, and consistent delivery." },
];

export default function AboutPage() {
  const lobby = PAGE_PHOTOS.lobby;

  return (
    <>
      <PageIntro
        crumbs={[{ label: "About" }]}
        label="Our story"
        title="About Terravana"
        intro="A premium lifestyle and travel solutions brand focused on creating well-curated, stress-free travel experiences."
      >
        <Link href="/contact" className="btn btn-sun">
          Get in Touch
          <SparkIcon className="size-4" />
        </Link>
      </PageIntro>

      <WidePhoto src={lobby.src} alt={lobby.alt} priority />

      <section aria-labelledby="mission" className="container-site pt-24 md:pt-36">
        <div className="grid gap-6 lg:grid-cols-[1fr_3fr] lg:gap-0">
          <p className="section-label lg:pt-3">Our mission</p>
          <div>
            <h2 id="mission" className="h-lg" data-type>
              <Typed>Lifestyle over tourism</Typed>
            </h2>
            <p className="mt-10 max-w-[30ch] text-[clamp(1.5rem,2.6vw,2.5rem)] leading-[1.2] font-medium tracking-[-0.035em] type-after [--type-step:12ms]" data-type data-words>
              <Typed>We handle the full journey, from visa advisory and documentation support to travel planning, accommodation,
              flights, and on-ground concierge services.</Typed>
            </p>
            <div className="mt-10 grid max-w-[60rem] gap-6 text-soft md:grid-cols-2">
              <p className="[--type-start:1800ms] [--type-step:10ms]" data-type>
                <Typed>Our approach goes beyond bookings. We design experiences that balance comfort, culture, and purpose,
                tailored to each client&apos;s needs.</Typed>
              </p>
              <p className="[--type-start:1800ms] [--type-step:10ms]" data-type>
                <Typed>At our core, Terravana stands for quality, attention to detail, and calm professionalism. We do not push
                mass tourism or one-size-fits-all packages.</Typed>
              </p>
            </div>
          </div>
        </div>
      </section>

      <Section id="philosophy" label="Philosophy" title="How we think">
        <Cells cols={3} numbered items={PHILOSOPHY} />
      </Section>

      <Section id="values" label="What we stand for" title="Our values">
        <Cells cols={4} items={VALUES} />
      </Section>

      <Section id="who-we-serve" label="Who we serve" title="Designed for you">
        <PhotoCards
          items={[
            { title: "Individuals", text: "Solo travelers seeking curated, seamless experiences.", photo: PAGE_PHOTOS.wellness },
            { title: "Families & Couples", text: "Family vacations and romantic getaways creating lasting memories.", photo: PAGE_PHOTOS.family },
            { title: "Companies & Groups", text: "Corporate retreats, team bonding, and group travel coordination.", photo: PAGE_PHOTOS.group },
          ]}
        />
      </Section>
    </>
  );
}
