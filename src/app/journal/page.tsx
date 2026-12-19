import type { Metadata } from "next";
import { PageIntro } from "@/components/page/PageIntro";
import { EmptyState } from "@/components/stories/EmptyState";
import { PostCards } from "@/components/stories/PostCards";
import { getPosts } from "@/lib/content";

export async function generateMetadata(): Promise<Metadata> {
  const posts = await getPosts();
  return {
    title: "Journal",
    description: "Destination guides, visa information and travel planning advice from Terravana.",
    alternates: { canonical: "/journal" },
    ...(posts.length ? {} : { robots: { index: false } }),
  };
}

export default async function JournalPage() {
  const posts = await getPosts();

  return (
    <>
      <PageIntro
        crumbs={[{ label: "Journal" }]}
        label="Journal"
        title="Travel notes and visa guides"
        intro="Destinations, visa information and travel planning, clearly explained."
      />
      {posts.length ? (
        <>
          <h2 className="sr-only">Articles</h2>
          <PostCards posts={posts} />
        </>
      ) : (
        <EmptyState text="The first articles are being written. Until then, ask us anything about your trip or visa." href="/contact" label="Ask a question" />
      )}
    </>
  );
}
