import Link from "next/link";
import { SectionIntro } from "@/components/home/SectionIntro";
import { ArrowRightIcon } from "@/components/icons";
import { PostCards } from "@/components/stories/PostCards";
import type { Post } from "@/lib/content";

/** The latest articles. Hidden until the first one is published. */
export function JournalTeaser({ posts }: { posts: Post[] }) {
  if (!posts.length) return null;
  return (
    <section aria-labelledby="journal" className="pt-24 md:pt-36">
      <SectionIntro id="journal" label="Journal" title="Travel notes and visa guides" />
      <div className="mt-12 md:mt-16">
        <PostCards posts={posts.slice(0, 3)} />
      </div>
      <div className="container-site">
        <Link href="/journal" className="mt-8 inline-flex min-h-11 items-center gap-2 font-semibold tracking-tight hover:text-sun">
          Read the journal
          <ArrowRightIcon className="size-4" />
        </Link>
      </div>
    </section>
  );
}
