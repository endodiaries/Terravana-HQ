import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ArrowRightIcon } from "@/components/icons";
import { Breadcrumbs } from "@/components/page/Breadcrumbs";
import { Section } from "@/components/page/Cells";
import { PostCards } from "@/components/stories/PostCards";
import { categoryLabel, parseArticle, readingMinutes, type Block } from "@/lib/article";
import { cloudinaryUrl } from "@/lib/cloudinary";
import { getPost, getPosts } from "@/lib/content";
import { formatDate } from "@/lib/format";
import { PLAN_TRIP_HREF, SITE, START_APPLICATION_HREF } from "@/lib/site";

/** Cache Components needs at least one address; with no articles yet, a placeholder that 404s. */
const NO_POSTS = "coming-soon";

export async function generateStaticParams() {
  const posts = await getPosts();
  return posts.length ? posts.map((p) => ({ slug: p.slug })) : [{ slug: NO_POSTS }];
}

export async function generateMetadata({ params }: PageProps<"/journal/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) return {};
  const cover = cloudinaryUrl(post.cover_public_id, { width: 1200, height: 630 });
  return {
    title: post.title,
    description: post.excerpt || undefined,
    alternates: { canonical: `/journal/${slug}` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.excerpt || undefined,
      publishedTime: post.published_at ?? undefined,
      ...(cover ? { images: [{ url: cover, width: 1200, height: 630 }] } : {}),
    },
  };
}

function ArticleBlock({ block }: { block: Block }) {
  switch (block.type) {
    case "h2":
      return <h2 className="h-md mt-14">{block.text}</h2>;
    case "h3":
      return <h3 className="mt-10 text-xl font-semibold tracking-[-0.03em]">{block.text}</h3>;
    case "ul":
      return (
        <ul className="mt-6 border-t border-line">
          {block.items.map((item) => (
            <li key={item} className="flex items-start gap-4 border-b border-line py-3">
              <span aria-hidden="true" className="mt-2.5 size-2 shrink-0 bg-sun" />
              {item}
            </li>
          ))}
        </ul>
      );
    case "quote":
      return <blockquote className="lead mt-10 border-l-2 border-sun pl-6">{block.text}</blockquote>;
    default:
      return <p className="mt-6">{block.text}</p>;
  }
}

/**
 * Articles published after the site was built have addresses it did not know then, so the
 * article streams in when it is first visited (and is cached from then on).
 */
export default function ArticlePage({ params }: PageProps<"/journal/[slug]">) {
  return (
    <Suspense fallback={<div className="container-site page-top min-h-dvh" aria-hidden="true" />}>
      <Article params={params} />
    </Suspense>
  );
}

async function Article({ params }: { params: PageProps<"/journal/[slug]">["params"] }) {
  const { slug } = await params;
  const [post, all] = await Promise.all([getPost(slug), getPosts()]);
  if (!post) notFound();

  const cover = cloudinaryUrl(post.cover_public_id, { width: 2000, height: 857 });
  const more = all.filter((p) => p.id !== post.id).slice(0, 3);
  const visa = post.category === "visa";
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt || undefined,
    datePublished: post.published_at ?? undefined,
    dateModified: post.updated_at,
    ...(cover ? { image: cover } : {}),
    author: { "@type": "Organization", name: SITE.name },
    publisher: { "@type": "Organization", name: SITE.legalName },
    mainEntityOfPage: `/journal/${post.slug}`,
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <article>
        <header className="container-site page-top pb-12 md:pb-16">
          <Breadcrumbs items={[{ label: "Journal", href: "/journal" }, { label: post.title }]} />
          <div className="mt-10 grid gap-6 md:mt-16 lg:grid-cols-[1fr_3fr] lg:gap-0">
            <p className="section-label lg:pt-4">{categoryLabel(post.category)}</p>
            <div>
              <h1 className="h-xl max-w-[20ch]">{post.title}</h1>
              {post.excerpt ? <p className="lead mt-6 max-w-[44ch] text-soft">{post.excerpt}</p> : null}
              <p className="mt-6 text-sm text-faint tabular-nums">
                {post.published_at ? <time dateTime={post.published_at}>{formatDate(post.published_at)}</time> : null}
                {post.published_at ? " · " : ""}
                {readingMinutes(post.body)} min read
              </p>
            </div>
          </div>
        </header>

        {cover ? (
          <div className="container-site">
            <div className="aspect-[4/3] overflow-hidden sm:aspect-[16/9] lg:aspect-[21/9]">
              <Image src={cover} alt="" width={2000} height={857} priority sizes="(min-width: 1440px) 1360px, 100vw" className="size-full object-cover" />
            </div>
          </div>
        ) : null}

        <div className="container-site grid pt-8 pb-8 lg:grid-cols-[1fr_3fr]">
          <div className="max-w-[68ch] text-[1.0625rem] leading-[1.7] text-white/85 lg:col-start-2">
            {parseArticle(post.body).map((block, i) => (
              <ArticleBlock key={i} block={block} />
            ))}

            <aside aria-label="Plan with Terravana" className="mt-16 border border-line bg-surface p-6 md:p-8">
              <p className="h-md">{visa ? "Need help with your visa?" : "Ready to plan your trip?"}</p>
              <p className="mt-3 text-soft">Tell us your vision. No pressure. Just clarity and confidence.</p>
              <Link href={visa ? START_APPLICATION_HREF : PLAN_TRIP_HREF} className="btn btn-sun mt-6">
                {visa ? "Start Your Application" : "Plan Your Trip"}
                <ArrowRightIcon className="size-4" />
              </Link>
            </aside>
          </div>
        </div>
      </article>

      {more.length ? (
        <Section id="more-articles" label="Journal" title="More from the journal">
          <PostCards posts={more} />
        </Section>
      ) : null}
    </>
  );
}
