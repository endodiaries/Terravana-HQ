import Image from "next/image";
import Link from "next/link";
import { PlusIcon } from "@/components/icons";
import type { Experience } from "@/lib/content";
import { experiencePhoto, imgProps } from "@/lib/photo";
import { Typed } from "@/components/motion/Typed";

/** The old site's "Why Terravana", word for word. */
const REASONS = [
  { title: "No mass tourism", text: "Every journey is unique and tailored to your preferences. We curate, never copy." },
  { title: "Handpicked partners", text: "We work only with trusted partners who share our commitment to quality and excellence." },
  { title: "Personal approach", text: "From initial consultation to post-trip follow-up, you work directly with our team." },
  { title: "Quality-first", text: "Attention to detail, calm professionalism, and responsible travel practices." },
];

/** Photo cells of experiences on the left, the reasons on the right, like the reference's team section. */
export function WhyTerravana({ experiences }: { experiences: Experience[] }) {
  const shown = experiences.filter((e) => experiencePhoto(e)).slice(0, 4);
  return (
    <section aria-labelledby="why-terravana" className="mt-24 border-t border-line md:mt-36">
      <div className="mx-auto grid max-w-[90rem] lg:grid-cols-2">
        <ul className="order-2 grid grid-cols-2 border-line lg:order-1 lg:border-r">
          {shown.map((e) => {
            const photo = experiencePhoto(e, 800, 800)!;
            return (
              <li key={e.id} className="border-b border-line p-2 odd:border-r sm:p-4 lg:p-10" data-reveal>
                <Link href="/experiences" className="group relative block aspect-square overflow-hidden">
                  <Image
                    {...imgProps(photo, 800, 800)}
                    alt={photo.alt}
                    sizes="(min-width: 1024px) 22vw, 50vw"
                    className="size-full object-cover transition-transform duration-700 ease-brand group-hover:scale-105"
                  />
                  <span className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
                  <span className="absolute inset-x-3 bottom-3 sm:inset-x-4 sm:bottom-4">
                    <span className="block text-base font-semibold tracking-tight sm:text-lg">{e.name}</span>
                    <span className="mt-0.5 hidden text-sm text-white/80 sm:block">{e.summary}</span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="order-1 flex flex-col px-4 pt-16 pb-12 md:px-6 lg:order-2 lg:p-10" data-reveal>
          <p className="section-label">
            Why Terravana
          </p>
          <h2 id="why-terravana" className="h-xl mt-6 max-w-[14ch]" data-type>
            <Typed>Built on trust, driven by intention</Typed>
          </h2>
          <p className="mt-6 text-lg text-soft type-after [--type-step:14ms]" data-type><Typed>What separates Terravana from mass tourism.</Typed></p>

          <ul className="mt-14 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:mt-auto lg:pt-16">
            {REASONS.map((r) => (
              <li key={r.title}>
                <PlusIcon className="size-6" />
                <h3 className="mt-5 text-lg font-semibold tracking-tight">{r.title}</h3>
                <p className="mt-2 text-[0.9375rem] text-soft">{r.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
