"use server";

import { refresh, updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { ENQUIRY_STATUSES } from "@/lib/admin/data";
import { RESOURCES, parseRecord, type FieldErrors, type ResourceKey } from "@/lib/admin/resources";
import { requireAdmin } from "@/lib/auth";
import { CONTENT_TAGS } from "@/lib/content";
import { createClient } from "@/lib/supabase/server";

export type SaveState = { ok?: boolean; error?: string; errors?: FieldErrors; at?: number };

const isId = (id: string) => /^[0-9a-f-]{36}$/i.test(id);

function dbError(message: string, code?: string): SaveState {
  if (code === "23505") return { errors: { slug: "Another article already uses this web address. Change it slightly." } };
  if (code === "23514") return { error: "One of the values is too long or not allowed. Check the fields and try again." };
  console.error("Admin save failed:", message);
  return { error: "That could not be saved just now. Please try again." };
}

/** Saves an edit. Everything is checked again here; the database checks once more. */
export async function saveRecord(key: ResourceKey, id: string, _prev: SaveState, form: FormData): Promise<SaveState> {
  const def = RESOURCES[key];
  if (!def) return { error: "Unknown section." };
  await requireAdmin(`/admin/${def.path}`);
  if (!isId(id)) return { error: "This entry no longer exists." };
  const { values, errors } = parseRecord(def, form);
  if (Object.keys(errors).length) return { errors };

  const db = await createClient();
  if (key === "posts" && values.published) {
    const { data: current } = await db.from("posts").select("published_at").eq("id", id).maybeSingle();
    if (!current?.published_at) values.published_at = new Date().toISOString();
  }
  const { data, error } = await db.from(def.table).update(values as never).eq("id", id).select("id");
  if (error) return dbError(error.message, error.code);
  if (!data?.length) return { error: "This entry no longer exists, or you are no longer signed in as an admin." };
  updateTag(CONTENT_TAGS[def.tag]);
  // Reload this page with the saved values, so the form shows what is now stored.
  refresh();
  return { ok: true, at: Date.now() };
}

export async function createRecord(key: ResourceKey, _prev: SaveState, form: FormData): Promise<SaveState> {
  const def = RESOURCES[key];
  if (!def) return { error: "Unknown section." };
  await requireAdmin(`/admin/${def.path}`);
  if (!def.canCreate) return { error: "New entries cannot be added here." };
  const { values, errors } = parseRecord(def, form);
  if (Object.keys(errors).length) return { errors };
  if (key === "posts" && values.published) values.published_at = new Date().toISOString();

  const db = await createClient();
  const { data, error } = await db.from(def.table).insert(values as never).select("id").single();
  if (error) return dbError(error.message, error.code);
  updateTag(CONTENT_TAGS[def.tag]);
  redirect(`/admin/${def.path}/${(data as { id: string }).id}?saved=1`);
}

export async function deleteRecord(key: ResourceKey, id: string): Promise<void> {
  const def = RESOURCES[key];
  if (!def) return;
  await requireAdmin(`/admin/${def.path}`);
  if (!def.canCreate || !isId(id)) return;
  const db = await createClient();
  await db.from(def.table).delete().eq("id", id);
  updateTag(CONTENT_TAGS[def.tag]);
  redirect(`/admin/${def.path}?deleted=1`);
}

export async function updateEnquiry(id: string, _prev: SaveState, form: FormData): Promise<SaveState> {
  await requireAdmin("/admin/enquiries");
  if (!isId(id)) return { error: "This enquiry no longer exists." };
  const status = String(form.get("status") ?? "");
  const notes = String(form.get("admin_notes") ?? "").slice(0, 5000);
  if (!(ENQUIRY_STATUSES as readonly string[]).includes(status)) return { errors: { status: "Choose a status." } };
  const db = await createClient();
  const { data, error } = await db.from("enquiries").update({ status, admin_notes: notes }).eq("id", id).select("id");
  if (error || !data?.length) return { error: "That could not be saved just now. Please try again." };
  refresh();
  return { ok: true, at: Date.now() };
}

export async function deleteEnquiry(id: string): Promise<void> {
  await requireAdmin("/admin/enquiries");
  if (!isId(id)) return;
  const db = await createClient();
  await db.from("enquiries").delete().eq("id", id);
  redirect("/admin/enquiries?deleted=1");
}
