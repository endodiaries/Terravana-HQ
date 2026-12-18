import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon } from "@/components/icons";
import type { Destination } from "@/lib/content";
import { formatStartingPrice } from "@/lib/format";
import { DESTINATION_PHOTOS } from "@/lib/photos";

function planHref(name: string) {
  return `/contact?service=travel-planning&destination=${encodeURIComponent(name)}`;
}

/** Sentence case for the old site's highlight lists ("Safari experiences, cultural immersions, ..."). */
function highlights(summary: string) {
  return summary
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean)
    .map((s) => s.charAt(0).toUpperCase() + s.slice(1));
}

/** Two cards to a row divided by lines, like the reference's featured retreats. */
export function DestinationsGrid({ destinations }: { destinations: Destination[] }) {
  return (
    <section aria-labelledby="destinations" className="pt-24 md:pt-36">
      <div className="container-site grid gap-6 lg:grid-cols-2 lg:items-end" data-reveal>
        <h2 id="destinations" className="h-xl">
          Destinations
        </h2>
        <p className="max-w-[44ch] text-lg text-soft">
          Curated destinations across Africa, Europe, Middle East, and beyond. Inspiration and exploration: discover
          where we curate exceptional travel experiences.
        </p>
      </div>

      <ul className="mt-12 grid border-t border-line md:mt-16 lg:grid-cols-2">
        {destinations.map((d) => {
          const photo = DESTINATION_PHOTOS[d.slug];
          return (
            <li key={d.id} className="border-b border-line lg:odd:border-r" data-reveal>
              <article className="grid gap-5 p-4 sm:grid-cols-2 sm:grid-rows-[auto_1fr_auto] sm:gap-x-6 md:p-6 lg:gap-x-10 lg:p-10">
                <header>
                  <h3 className="h-md">
                    <Link href={`/destinations/${d.slug}`} className="hover:text-sun">
                      {d.name}
                    </Link>
                  </h3>
                  <p className="mt-2 text-lg font-semibold tracking-tight">
                    {d.starting_price_usd ? <span className="font-normal text-soft">from </span> : null}
                    <span className="tabular-nums">{formatStartingPrice(d.starting_price_usd)}</span>
                  </p>
                </header>

                {photo ? (
                  <div className="aspect-[15/16] overflow-hidden sm:col-start-2 sm:row-span-3 sm:row-start-1">
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      placeholder="blur"
                      sizes="(min-width: 1024px) 22vw, (min-width: 640px) 45vw, 100vw"
                      className="size-full object-cover"
                    />
                  </div>
                ) : null}

                <ul className="self-end text-[0.9375rem] sm:col-start-1">
                  {highlights(d.summary).map((h) => (
                    <li key={h} className="flex items-center justify-between gap-4 border-b border-line py-2.5 last:border-b-0">
                      {h}
                      <span aria-hidden="true" className="size-2 shrink-0 bg-sun" />
                    </li>
                  ))}
                </ul>

                <Link href={planHref(d.name)} className="btn btn-card sm:col-start-1">
                  Plan this trip
                  <span className="sr-only"> to {d.name}</span>
                  <ArrowRightIcon className="size-4" />
                </Link>
              </article>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
