import "server-only";
import { notFound, redirect } from "next/navigation";
import { connection } from "next/server";
import { cache } from "react";
import { createClient } from "@/lib/supabase/server";

export type CurrentUser = { id: string; email: string };

/** The signed-in user, verified with Supabase Auth on the server (not just read from a cookie). */
export const getCurrentUser = cache(async (): Promise<CurrentUser | null> => {
  // Always checked at the moment of the visit, never ahead of time: the session check reads the clock.
  await connection();
  const supabase = await createClient();
  const { data, error } = await supabase.auth.getUser();
  if (error || !data.user) return null;
  return { id: data.user.id, email: data.user.email ?? "" };
});

/**
 * True only when this user is in public.admins. RLS lets an admin see the admin list and
 * nobody else, so a non-admin simply finds no row.
 */
export const isAdmin = cache(async (): Promise<boolean> => {
  const user = await getCurrentUser();
  if (!user) return false;
  const supabase = await createClient();
  const { data, error } = await supabase.from("admins").select("user_id").eq("user_id", user.id).maybeSingle();
  return !error && Boolean(data);
});

/** For admin pages and actions: signed out goes to sign in; signed in but not an admin sees a 404. */
export async function requireAdmin(next = "/admin"): Promise<CurrentUser> {
  const user = await getCurrentUser();
  if (!user) redirect(`/admin/sign-in?next=${encodeURIComponent(next)}`);
  if (!(await isAdmin())) notFound();
  return user;
}

/** Only same-site paths after sign-in (blocks open redirects). */
export function safeNextPath(next: unknown, fallback = "/admin"): string {
  if (typeof next !== "string") return fallback;
  if (!next.startsWith("/") || next.startsWith("//") || next.includes("\\")) return fallback;
  return next;
}
