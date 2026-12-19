import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { createPublicClient } from "@/lib/supabase/public";
import type { Tables } from "@/lib/supabase/types";

/**
 * Published content, read as an anonymous visitor (so RLS shows only what is published)
 * and cached. Each reader has a tag; admin edits (phase 8) call revalidateTag with it.
 */

export type Service = Tables<"services">;
export type Destination = Tables<"destinations">;
export type Package = Tables<"packages">;
export type Experience = Tables<"experiences">;
export type Testimonial = Tables<"testimonials">;
export type Stat = Tables<"stats">;
export type Post = Tables<"posts">;

export const CONTENT_TAGS = {
  services: "services",
  destinations: "destinations",
  packages: "packages",
  experiences: "experiences",
  testimonials: "testimonials",
  stats: "stats",
  posts: "posts",
} as const;

function fail(what: string, message: string): never {
  throw new Error(`Could not load ${what}: ${message}`);
}

export async function getServices(kind?: "main" | "more" | "visa"): Promise<Service[]> {
  "use cache";
  cacheLife("hours");
  cacheTag(CONTENT_TAGS.services);
  let query = createPublicClient().from("services").select("*").order("position");
  if (kind) query = query.eq("kind", kind);
  const { data, error } = await query;
  if (error) fail("services", error.message);
  return data;
}

export async function getService(slug: string): Promise<Service | null> {
  "use cache";
  cacheLife("hours");
  cacheTag(CONTENT_TAGS.services);
  const { data, error } = await createPublicClient().from("services").select("*").eq("slug", slug).maybeSingle();
  if (error) fail("the service", error.message);
  return data;
}

export async function getDestinations(): Promise<Destination[]> {
  "use cache";
  cacheLife("hours");
  cacheTag(CONTENT_TAGS.destinations);
  const { data, error } = await createPublicClient().from("destinations").select("*").order("position");
  if (error) fail("destinations", error.message);
  return data;
}

export async function getDestination(slug: string): Promise<Destination | null> {
  "use cache";
  cacheLife("hours");
  cacheTag(CONTENT_TAGS.destinations);
  const { data, error } = await createPublicClient()
    .from("destinations")
    .select("*")
    .eq("slug", slug)
    .maybeSingle();
  if (error) fail("the destination", error.message);
  return data;
}

export async function getPackages(): Promise<Package[]> {
  "use cache";
  cacheLife("hours");
  cacheTag(CONTENT_TAGS.packages);
  const { data, error } = await createPublicClient().from("packages").select("*").order("position");
  if (error) fail("packages", error.message);
  return data;
}

export async function getExperiences(): Promise<Experience[]> {
  "use cache";
  cacheLife("hours");
  cacheTag(CONTENT_TAGS.experiences);
  const { data, error } = await createPublicClient().from("experiences").select("*").order("position");
  if (error) fail("experiences", error.message);
  return data;
}

/** Empty until the owner publishes real testimonials; sections hide when empty. */
export async function getTestimonials(): Promise<Testimonial[]> {
  "use cache";
  cacheLife("hours");
  cacheTag(CONTENT_TAGS.testimonials);
  const { data, error } = await createPublicClient().from("testimonials").select("*").order("position");
  if (error) fail("testimonials", error.message);
  return data;
}

/** Only published figures (each has a real value); the section hides when empty. */
export async function getStats(): Promise<Stat[]> {
  "use cache";
  cacheLife("hours");
  cacheTag(CONTENT_TAGS.stats);
  const { data, error } = await createPublicClient().from("stats").select("*").order("position");
  if (error) fail("statistics", error.message);
  return data;
}

export async function getPosts(limit?: number): Promise<Post[]> {
  "use cache";
  cacheLife("hours");
  cacheTag(CONTENT_TAGS.posts);
  let query = createPublicClient().from("posts").select("*").order("published_at", { ascending: false });
  if (limit) query = query.limit(limit);
  const { data, error } = await query;
  if (error) fail("articles", error.message);
  return data;
}

export async function getPost(slug: string): Promise<Post | null> {
  "use cache";
  cacheLife("hours");
  cacheTag(CONTENT_TAGS.posts);
  const { data, error } = await createPublicClient().from("posts").select("*").eq("slug", slug).maybeSingle();
  if (error) fail("the article", error.message);
  return data;
}
