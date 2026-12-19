import Link from "next/link";
import { SectionIntro } from "@/components/home/SectionIntro";
import { ArrowRightIcon } from "@/components/icons";
import { StoryList } from "@/components/stories/StoryList";
import type { Testimonial } from "@/lib/content";

/** Real client stories only. The homepage leaves this out entirely until one is published. */
export function Testimonials({ items }: { items: Testimonial[] }) {
  if (!items.length) return null;
  return (
    <section aria-labelledby="stories" className="pt-24 md:pt-36">
      <SectionIntro id="stories" label="Client stories" title="Journeys and visa success stories" />
      <div className="mt-12 md:mt-16">
        <StoryList items={items.slice(0, 6)} />
      </div>
      {items.length > 6 ? (
        <div className="container-site">
          <Link href="/stories" className="mt-8 inline-flex min-h-11 items-center gap-2 font-semibold tracking-tight hover:text-sun">
            Read every story
            <ArrowRightIcon className="size-4" />
          </Link>
        </div>
      ) : null}
    </section>
  );
}
