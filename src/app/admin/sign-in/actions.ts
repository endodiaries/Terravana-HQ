"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { safeNextPath } from "@/lib/auth";
import { TOO_MANY, allow } from "@/lib/rate-limit";
import { createClient } from "@/lib/supabase/server";

export type AuthState = { error?: string; notice?: string; email?: string };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function signIn(_prev: AuthState, form: FormData): Promise<AuthState> {
  const email = String(form.get("email") ?? "").trim().toLowerCase();
  const password = String(form.get("password") ?? "");
  const next = safeNextPath(form.get("next"));
  if (!EMAIL_RE.test(email)) return { error: "Enter your email address.", email };
  if (!password) return { error: "Enter your password.", email };
  if (!(await allow("admin-sign-in", 10, 10 * 60_000))) return { error: TOO_MANY, email };

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) return { error: "That email or password is not right. Please try again.", email };
  redirect(next);
}

/** Sends a reset link. Says the same thing whether or not the email has an account. */
export async function sendReset(_prev: AuthState, form: FormData): Promise<AuthState> {
  const email = String(form.get("email") ?? "").trim().toLowerCase();
  if (!EMAIL_RE.test(email)) return { error: "Enter your email address first, then press Reset password.", email };
  if (!(await allow("admin-reset", 3, 15 * 60_000))) return { error: TOO_MANY, email };
  const h = await headers();
  const origin = process.env.NEXT_PUBLIC_SITE_URL || `${h.get("x-forwarded-proto") ?? "http"}://${h.get("host")}`;
  const supabase = await createClient();
  await supabase.auth.resetPasswordForEmail(email, { redirectTo: `${origin.replace(/\/$/, "")}/auth/callback?next=/admin/new-password` });
  return { notice: "If that email has an admin account, a reset link is on its way. It works once, for an hour.", email };
}

export async function setNewPassword(_prev: AuthState, form: FormData): Promise<AuthState> {
  const password = String(form.get("password") ?? "");
  if (password.length < 10) return { error: "Use at least 10 characters." };
  const supabase = await createClient();
  const { data } = await supabase.auth.getUser();
  if (!data.user) return { error: "This reset link has expired. Ask for a new one on the sign-in page." };
  const { error } = await supabase.auth.updateUser({ password });
  if (error) return { error: "That password could not be saved. Try a longer one, or one you have not used before." };
  redirect("/admin");
}

export async function signOut() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/admin/sign-in");
}
