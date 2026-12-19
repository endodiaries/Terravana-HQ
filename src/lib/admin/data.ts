import "server-only";
import type { ResourceDef } from "@/lib/admin/resources";
import { requireAdmin } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";
import type { Tables } from "@/lib/supabase/types";

/**
 * Admin reads, as the signed-in admin (RLS shows hidden entries and enquiries only to admins).
 * Never cached: the admin always sees the latest.
 */
type Row = Record<string, unknown> & { id: string };

export async function listRecords(def: ResourceDef): Promise<Row[]> {
  await requireAdmin();
  const db = await createClient();
  const { data, error } = await db.from(def.table).select("*").order(def.order.column, { ascending: def.order.ascending });
  if (error) throw new Error(`Could not load ${def.many.toLowerCase()}: ${error.message}`);
  return data as unknown as Row[];
}

export async function getRecord(def: ResourceDef, id: string): Promise<Row | null> {
  await requireAdmin();
  if (!/^[0-9a-f-]{36}$/i.test(id)) return null;
  const db = await createClient();
  const { data } = await db.from(def.table).select("*").eq("id", id).maybeSingle();
  return (data as unknown as Row) ?? null;
}

export type Enquiry = Tables<"enquiries">;
export const ENQUIRY_STATUSES = ["new", "in-progress", "closed"] as const;
export type EnquiryStatus = (typeof ENQUIRY_STATUSES)[number];

export async function listEnquiries(status?: EnquiryStatus | "all"): Promise<Enquiry[]> {
  await requireAdmin();
  const db = await createClient();
  let q = db.from("enquiries").select("*").order("created_at", { ascending: false }).limit(500);
  if (status && status !== "all") q = q.eq("status", status);
  const { data, error } = await q;
  if (error) throw new Error(`Could not load enquiries: ${error.message}`);
  return data;
}

export async function enquiryCounts(): Promise<Record<EnquiryStatus | "all", number>> {
  await requireAdmin();
  const db = await createClient();
  const counts = await Promise.all(
    ENQUIRY_STATUSES.map(async (s) => {
      const { count } = await db.from("enquiries").select("id", { count: "exact", head: true }).eq("status", s);
      return [s, count ?? 0] as const;
    }),
  );
  const out = Object.fromEntries(counts) as Record<EnquiryStatus, number>;
  return { ...out, all: counts.reduce((n, [, c]) => n + c, 0) };
}

export async function getEnquiry(id: string): Promise<Enquiry | null> {
  await requireAdmin();
  if (!/^[0-9a-f-]{36}$/i.test(id)) return null;
  const db = await createClient();
  const { data } = await db.from("enquiries").select("*").eq("id", id).maybeSingle();
  return data;
}

/** Which keys are set (never their values), for the overview's set-up list. */
export function setupStatus() {
  return {
    enquiries: Boolean(process.env.SUPABASE_SERVICE_ROLE_KEY),
    email: Boolean(process.env.RESEND_API_KEY && process.env.EMAIL_FROM),
    photos: Boolean(process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME && process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET),
    tiktok: Boolean(process.env.NEXT_PUBLIC_TIKTOK_URL),
  };
}
