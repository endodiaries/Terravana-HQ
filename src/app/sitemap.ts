import type { MetadataRoute } from "next";
import { getDestinations, getPosts, getServices, getTestimonials } from "@/lib/content";
import { SITE_URL } from "@/lib/site";

/** Every public page. Client stories and the Journal are listed once they have real content. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [destinations, services, posts, stories] = await Promise.all([getDestinations(), getServices("main"), getPosts(), getTestimonials()]);
  const url = (path: string) => `${SITE_URL}${path}`;
  const fixed = ["", "/services", "/visa-services", "/destinations", "/packages", "/experiences", "/corporate", "/how-it-works", "/about", "/contact", "/privacy"];
  return [
    ...fixed.map((p) => ({ url: url(p), changeFrequency: "monthly" as const, priority: p === "" ? 1 : 0.8 })),
    ...services
      .filter((s) => s.slug !== "visa-processing")
      .map((s) => ({ url: url(`/services/${s.slug}`), lastModified: s.updated_at, changeFrequency: "monthly" as const, priority: 0.7 })),
    ...destinations.map((d) => ({ url: url(`/destinations/${d.slug}`), lastModified: d.updated_at, changeFrequency: "monthly" as const, priority: 0.7 })),
    ...(stories.length ? [{ url: url("/stories"), changeFrequency: "weekly" as const, priority: 0.6 }] : []),
    ...(posts.length ? [{ url: url("/journal"), changeFrequency: "weekly" as const, priority: 0.6 }] : []),
    ...posts.map((p) => ({ url: url(`/journal/${p.slug}`), lastModified: p.updated_at, changeFrequency: "yearly" as const, priority: 0.5 })),
  ];
}
