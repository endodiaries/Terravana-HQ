"use server";

import { redirect } from "next/navigation";
import { after } from "next/server";
import { enquiryAlert, enquiryConfirmation } from "@/lib/email/enquiry-emails";
import { emailConfig, emailReady, sendEmail } from "@/lib/email/send";
import { looksLikeSpam, parseEnquiry, type EnquiryField, type EnquiryValues } from "@/lib/enquiry";
import { TOO_MANY, allow } from "@/lib/rate-limit";
import { SITE } from "@/lib/site";
import { createServiceClient } from "@/lib/supabase/admin";

export type EnquiryState = {
  error?: string;
  errors?: Partial<Record<EnquiryField, string>>;
  /** Sent back with errors so the form keeps what the visitor typed. */
  values?: EnquiryValues;
};

const FALLBACK = `We couldn't send your enquiry just now. Please message us on WhatsApp (${SITE.whatsappDisplay}) or email ${SITE.email}.`;

/** The quickest a person can fill the form in, in milliseconds. Faster is a bot. */
const MIN_FILL_MS = 3000;

export async function sendEnquiry(_prev: EnquiryState, form: FormData): Promise<EnquiryState> {
  // Spam checks a person never notices: a hidden field only bots fill, and a minimum time
  // on the page (set by the form once it loads). Bots are shown the thank-you page as usual.
  if (form.get("website")) redirect("/contact/thanks");
  const started = Number(form.get("started") || 0);
  if (started && Date.now() - started < MIN_FILL_MS) redirect("/contact/thanks");

  const { values, errors, enquiry } = parseEnquiry((k) => form.get(k));
  if (!enquiry) return { errors, values };
  if (looksLikeSpam(enquiry.message)) {
    return { errors: { message: "Please send your message with three web links at most." }, values };
  }

  if (!(await allow("enquiry", 5, 10 * 60_000))) return { error: TOO_MANY, values };

  const db = createServiceClient();
  if (!db) {
    console.error("Enquiry not saved: SUPABASE_SERVICE_ROLE_KEY is not set.");
    return { error: FALLBACK, values };
  }

  const sourcePath = String(form.get("source") ?? "").slice(0, 300) || "/contact";
  const { data: id, error } = await db.rpc("submit_enquiry", {
    p_full_name: enquiry.fullName,
    p_email: enquiry.email,
    p_phone: enquiry.phone || null,
    p_service: enquiry.service,
    p_destination: enquiry.destination || null,
    p_travel_dates: enquiry.travelDates || null,
    p_travellers: enquiry.travellers,
    p_message: enquiry.message,
    p_source_path: sourcePath,
  });
  if (error || !id) {
    if (error?.message.includes("too_many_enquiries")) return { error: TOO_MANY, values };
    console.error("Enquiry not saved:", error?.message);
    return { error: FALLBACK, values };
  }

  // The emails go out after the visitor sees the thank-you page; the enquiry is already saved.
  if (emailReady()) {
    after(async () => {
      const results = await Promise.allSettled([
        sendEmail(emailConfig().alertTo, enquiryAlert(enquiry, id), { replyTo: enquiry.email, idempotencyKey: `enquiry-alert:${id}` }),
        sendEmail([enquiry.email], enquiryConfirmation(enquiry), { replyTo: SITE.email, idempotencyKey: `enquiry-confirm:${id}` }),
      ]);
      for (const r of results) if (r.status === "rejected") console.error("Enquiry email failed:", String(r.reason));
    });
  }

  redirect("/contact/thanks");
}
