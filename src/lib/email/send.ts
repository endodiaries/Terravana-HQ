import "server-only";
import type { Email } from "./enquiry-emails";

/**
 * Sends email with Resend from the server. The key is read here only and never reaches the
 * browser. Until RESEND_API_KEY and EMAIL_FROM are set, nothing is sent (enquiries are still
 * saved in the database).
 */
export const emailConfig = () => ({
  apiKey: process.env.RESEND_API_KEY ?? "",
  from: process.env.EMAIL_FROM ?? "",
  alertTo: (process.env.ENQUIRY_ALERT_EMAIL || "hello@terravanahq.com").split(",").map((s) => s.trim()).filter(Boolean),
});

export const emailReady = () => {
  const c = emailConfig();
  return Boolean(c.apiKey && c.from);
};

export async function sendEmail(to: string[], email: Email, opts: { replyTo?: string; idempotencyKey: string }): Promise<void> {
  const c = emailConfig();
  if (!c.apiKey || !c.from) return;
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${c.apiKey}`,
      "Content-Type": "application/json",
      "Idempotency-Key": opts.idempotencyKey.slice(0, 256),
    },
    body: JSON.stringify({
      from: c.from,
      to,
      subject: email.subject,
      html: email.html,
      text: email.text,
      ...(opts.replyTo ? { reply_to: opts.replyTo } : {}),
    }),
    cache: "no-store",
  });
  if (!res.ok) {
    const body = (await res.json().catch(() => ({}))) as { message?: string };
    throw new Error(body.message ?? `Resend answered ${res.status}`);
  }
}
