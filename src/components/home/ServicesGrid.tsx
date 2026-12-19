import Image from "next/image";
import Link from "next/link";
import { SparkIcon } from "@/components/icons";
import { SectionIntro } from "@/components/home/SectionIntro";
import type { Service } from "@/lib/content";
import { SERVICE_PHOTOS } from "@/lib/photos";
import { Typed } from "@/components/motion/Typed";

/** Where each main service leads (pages built in phase 4). */
export const SERVICE_HREF: Record<string, string> = {
  "flight-booking": "/services/flight-booking",
  "hotel-reservations": "/services/hotel-reservations",
  "visa-processing": "/visa-services",
  "travel-planning": "/services/travel-planning",
};

/** The four main services as photo cells divided by lines, like the reference's statistics row. */
export function ServicesGrid({
  services,
  intro = true,
  headingLevel = "h3",
}: {
  services: Service[];
  /** The homepage's "What we do" opening; inner pages pass false and give their own heading. */
  intro?: boolean;
  headingLevel?: "h2" | "h3";
}) {
  const Heading = headingLevel;
  return (
    <section aria-labelledby={intro ? "what-we-do" : undefined} aria-label={intro ? undefined : "Main services"} className={intro ? "pt-24 md:pt-36" : ""}>
      {intro ? (
        <SectionIntro id="what-we-do" label="What we do" title="From visas to experiences, we handle it all">
          <p className="lead mt-6 max-w-[40ch] text-soft type-after" data-type><Typed>Everything you need for seamless travel, under one roof.</Typed></p>
        </SectionIntro>
      ) : null}

      <ul className={`grid border-t border-line sm:grid-cols-2 ${intro ? "mt-16 md:mt-24" : ""} ${services.length >= 4 ? "xl:grid-cols-4" : "xl:grid-cols-3"}`}>
        {services.map((service) => {
          const photo = SERVICE_PHOTOS[service.slug];
          const href = SERVICE_HREF[service.slug] ?? "/services";
          return (
            <li
              key={service.id}
              className="border-b border-line sm:odd:border-r xl:border-r xl:last:border-r-0"
              data-reveal
            >
              <Link href={href} className="group flex h-full flex-col p-4 md:p-6 lg:p-10">
                <div className="flex items-baseline justify-between gap-4">
                  <Heading className="text-xl font-semibold tracking-[-0.04em]">{service.title}</Heading>
                  <span className="text-[0.9375rem] font-medium text-faint tabular-nums">/ {String(service.position).padStart(2, "0")}</span>
                </div>
                {photo ? (
                  <div className="mt-5 aspect-[4/3] overflow-hidden">
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      placeholder="blur"
                      sizes="(min-width: 1280px) 25vw, (min-width: 640px) 50vw, 100vw"
                      className="size-full object-cover transition-transform duration-700 ease-brand group-hover:scale-105"
                    />
                  </div>
                ) : null}
                <p className="mt-5 text-[0.9375rem] text-soft">{service.summary}</p>
                <span className="mt-auto inline-flex items-center gap-2 pt-6 text-[0.9375rem] font-semibold tracking-tight transition-colors group-hover:text-sun">
                  Learn more
                  <SparkIcon className="size-4 transition-transform duration-300 group-hover:rotate-45" />
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
