import Image from "next/image";
import Link from "next/link";
import { categoryLabel, readingMinutes } from "@/lib/article";
import { cloudinaryUrl } from "@/lib/cloudinary";
import type { Post } from "@/lib/content";
import { formatDate } from "@/lib/format";

/** Article cards: the cover (once photos come from the admin), category, title, excerpt, date. */
export function PostCards({ posts, headingLevel = "h3" }: { posts: Post[]; headingLevel?: "h2" | "h3" }) {
  const Heading = headingLevel;
  return (
    <div className="overflow-hidden border-t border-line">
    <ul className="-mr-px grid md:grid-cols-2 xl:grid-cols-3">
      {posts.map((post) => {
        const cover = cloudinaryUrl(post.cover_public_id, { width: 900, height: 675 });
        return (
          <li key={post.id} className="border-b border-line border-r" data-reveal>
            <article className="group relative flex h-full flex-col p-4 md:p-6 lg:p-10">
              {cover ? (
                <div className="mb-6 aspect-[4/3] overflow-hidden">
                  <Image
                    src={cover}
                    alt=""
                    width={900}
                    height={675}
                    sizes="(min-width: 1280px) 30vw, (min-width: 768px) 45vw, 100vw"
                    className="size-full object-cover transition-transform duration-700 ease-(--ease-brand) group-hover:scale-[1.03]"
                  />
                </div>
              ) : null}
              <p className="text-sm text-sun">{categoryLabel(post.category)}</p>
              <Heading className="h-md mt-3">
                <Link href={`/journal/${post.slug}`} className="after:absolute after:inset-0 group-hover:text-sun">
                  {post.title}
                </Link>
              </Heading>
              {post.excerpt ? <p className="mt-3 text-[0.9375rem] text-soft">{post.excerpt}</p> : null}
              <p className="mt-auto pt-6 text-sm text-faint tabular-nums">
                {[formatDate(post.published_at), `${readingMinutes(post.body)} min read`].filter(Boolean).join(" · ")}
              </p>
            </article>
          </li>
        );
      })}
    </ul>
    </div>
  );
}
