import Image from "next/image";
import Link from "next/link";
import { SparkIcon } from "@/components/icons";
import { SectionIntro } from "@/components/home/SectionIntro";
import type { Stat } from "@/lib/content";
import { PHOTOS } from "@/lib/photos";
import { Typed } from "@/components/motion/Typed";

/** The old site's trust points (its scrolling strip). */
const TRUST_POINTS = ["Handpicked partners", "Visa advisory & support", "Fully curated experiences", "24/7 concierge support"];

/** "Who we are": photo on the left, the words lighting up on the right; real statistics once published. */
export function AboutSection({ stats }: { stats: Stat[] }) {
  return (
    <section aria-labelledby="who-we-are" className="pt-24 md:pt-36">
      <SectionIntro id="who-we-are" label="Who we are" title="A lifestyle brand that curates meaningful travel" />

      <div className="container-site mt-12 grid gap-8 md:mt-16 lg:grid-cols-2 lg:gap-6">
        <div className="aspect-[4/3] overflow-hidden lg:aspect-auto lg:min-h-[32rem]" data-reveal>
          <Image
            src={PHOTOS.about}
            alt="An infinity pool at a safari lodge, looking over the trees"
            placeholder="blur"
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="size-full object-cover"
          />
        </div>

        <div className="flex flex-col lg:pl-6">
          <p className="lead max-w-[30ch] text-[clamp(1.375rem,2.2vw,1.875rem)] [--type-step:14ms]" data-type data-words>
            <Typed>We go beyond bookings to design journeys that balance comfort, culture, and purpose, tailored to each
            client&rsquo;s needs.</Typed>
          </p>
          <p className="mt-6 max-w-[48ch] text-soft [--type-start:1500ms] [--type-step:10ms]" data-type>
            <Typed>Every journey is thoughtfully planned, responsibly executed, and supported from start to finish. We stand for
            quality, attention to detail, and calm professionalism.</Typed>
          </p>

          {stats.length ? (
            <dl className="mt-12 grid grid-cols-2 gap-x-6 gap-y-8 lg:mt-auto lg:pt-12">
              {stats.map((stat) => (
                <div key={stat.id}>
                  <dt className="sr-only">{stat.label}</dt>
                  <dd className="text-[clamp(2.5rem,4.5vw,4rem)] leading-none font-semibold tracking-[-0.05em] tabular-nums">
                    {stat.value}
                  </dd>
                  <dd aria-hidden="true" className="mt-2 text-[0.9375rem] text-soft">
                    {stat.label}
                  </dd>
                </div>
              ))}
            </dl>
          ) : (
            <ul className="mt-12 grid gap-x-6 gap-y-4 border-t border-line pt-8 sm:grid-cols-2 lg:mt-auto">
              {TRUST_POINTS.map((point) => (
                <li key={point} className="flex items-center gap-3 font-medium tracking-tight">
                  <span aria-hidden="true" className="size-3.5 shrink-0 spark" />
                  {point}
                </li>
              ))}
            </ul>
          )}

          <Link href="/about" className="btn btn-ghost mt-10 self-start">
            More about us
            <SparkIcon className="size-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
