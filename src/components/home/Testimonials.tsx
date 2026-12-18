import { SectionIntro } from "@/components/home/SectionIntro";
import type { Testimonial } from "@/lib/content";

/** Real client stories only. The homepage leaves this out entirely until one is published. */
export function Testimonials({ items }: { items: Testimonial[] }) {
  if (!items.length) return null;
  return (
    <section aria-labelledby="stories" className="pt-24 md:pt-36">
      <SectionIntro id="stories" label="Client stories" title="Journeys and visa success stories" />
      <ul className="mt-12 grid border-t border-line md:mt-16 md:grid-cols-2 xl:grid-cols-3">
        {items.slice(0, 6).map((t) => (
          <li key={t.id} className="border-b border-line p-4 md:p-6 md:odd:border-r lg:p-10 xl:border-r xl:[&:nth-child(3n)]:border-r-0" data-reveal>
            <figure className="flex h-full flex-col">
              <blockquote className="lead">&ldquo;{t.quote}&rdquo;</blockquote>
              <figcaption className="mt-auto pt-8 text-[0.9375rem]">
                <span className="font-semibold">{t.client_name}</span>
                {t.destination ? <span className="text-soft"> · {t.destination}</span> : null}
                {t.kind === "visa" ? <span className="text-soft"> · Visa success</span> : null}
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </section>
  );
}
