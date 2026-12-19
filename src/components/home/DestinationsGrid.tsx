import Image from "next/image";
import Link from "next/link";
import { SparkIcon } from "@/components/icons";
import type { Destination } from "@/lib/content";
import { formatStartingPrice } from "@/lib/format";
import { destinationPhoto, imgProps } from "@/lib/photo";
import { Typed } from "@/components/motion/Typed";

export function planHref(name: string) {
  return `/contact?service=travel-planning&destination=${encodeURIComponent(name)}`;
}

/** Sentence case for the old site's highlight lists ("Safari experiences, cultural immersions, ..."). */
export function highlights(summary: string) {
  return summary
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean)
    .map((s) => s.charAt(0).toUpperCase() + s.slice(1));
}

/** Two cards to a row divided by lines, like the reference's featured retreats. */
export function DestinationsGrid({
  destinations,
  intro = true,
  headingLevel = "h3",
}: {
  destinations: Destination[];
  /** The homepage opens with its own heading; the Destinations page has its h1 above instead. */
  intro?: boolean;
  headingLevel?: "h2" | "h3";
}) {
  const Heading = headingLevel;
  return (
    <section aria-labelledby={intro ? "destinations" : undefined} aria-label={intro ? undefined : "Our destinations"} className={intro ? "pt-24 md:pt-36" : ""}>
      {intro ? (
        <div className="container-site grid gap-6 lg:grid-cols-2 lg:items-end" data-reveal>
          <h2 id="destinations" className="h-xl" data-type>
            <Typed>Destinations</Typed>
          </h2>
          <p className="max-w-[44ch] text-lg text-soft [--type-start:500ms] [--type-step:10ms]" data-type>
            <Typed>Curated destinations across Africa, Europe, Middle East, and beyond. Inspiration and exploration: discover
            where we curate exceptional travel experiences.</Typed>
          </p>
        </div>
      ) : null}

      <ul className={`grid border-t border-line lg:grid-cols-2 ${intro ? "mt-12 md:mt-16" : ""}`}>
        {destinations.map((d) => {
          const photo = destinationPhoto(d, 900, 960);
          return (
            <li key={d.id} className="border-b border-line lg:odd:border-r" data-reveal>
              <article className="grid gap-5 p-4 sm:grid-cols-2 sm:grid-rows-[auto_1fr_auto] sm:gap-x-6 md:p-6 lg:gap-x-10 lg:p-10">
                <header>
                  <Heading className="h-md">
                    <Link href={`/destinations/${d.slug}`} className="hover:text-sun">
                      {d.name}
                    </Link>
                  </Heading>
                  <p className="mt-2 text-lg font-semibold tracking-tight">
                    {d.starting_price_usd ? <span className="font-normal text-soft">from </span> : null}
                    <span className="tabular-nums">{formatStartingPrice(d.starting_price_usd)}</span>
                  </p>
                </header>

                {photo ? (
                  <div className="aspect-[15/16] overflow-hidden sm:col-start-2 sm:row-span-3 sm:row-start-1">
                    <Image
                      {...imgProps(photo, 900, 960)}
                      alt={photo.alt}
                      sizes="(min-width: 1024px) 22vw, (min-width: 640px) 45vw, 100vw"
                      className="size-full object-cover"
                    />
                  </div>
                ) : null}

                <ul className="self-end text-[0.9375rem] sm:col-start-1">
                  {highlights(d.summary).map((h) => (
                    <li key={h} className="flex items-center justify-between gap-4 border-b border-line py-2.5 last:border-b-0">
                      {h}
                      <span aria-hidden="true" className="size-3 shrink-0 spark" />
                    </li>
                  ))}
                </ul>

                <Link href={planHref(d.name)} className="btn btn-card sm:col-start-1">
                  Plan this trip
                  <span className="sr-only"> to {d.name}</span>
                  <SparkIcon className="size-4" />
                </Link>
              </article>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
