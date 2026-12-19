import { serviceLabel, type Enquiry } from "@/lib/enquiry";
import { SITE } from "@/lib/site";

export type Email = { subject: string; html: string; text: string };

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");

const firstName = (full: string) => full.split(/\s+/)[0] || full;

function rows(e: Enquiry): [string, string][] {
  return [
    ["Name", e.fullName],
    ["Email", e.email],
    ["Phone / WhatsApp", e.phone || "Not given"],
    ["Service", serviceLabel(e.service)],
    ["Destination", e.destination || "Not given"],
    ["Travel dates", e.travelDates || "Not given"],
    ["Travellers", e.travellers ? String(e.travellers) : "Not given"],
  ];
}

function layout(body: string) {
  return `<!doctype html><html><body style="margin:0;background:#f4f4f4;font-family:Arial,Helvetica,sans-serif;color:#0f0f0f">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f4f4f4;padding:24px 12px"><tr><td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#ffffff">
<tr><td style="background:#0a0a0a;padding:20px 28px;color:#ffffff;font-size:18px;font-weight:bold;letter-spacing:-0.02em">
<span style="display:inline-block;width:10px;height:10px;border:2px solid #fece00;margin-right:10px"></span>Terravana</td></tr>
<tr><td style="padding:28px;font-size:15px;line-height:1.55">${body}</td></tr>
<tr><td style="padding:18px 28px;border-top:1px solid #e6e6e6;font-size:12px;color:#666">${esc(SITE.legalName)} · ${esc(SITE.email)} · WhatsApp ${esc(SITE.whatsappDisplay)}</td></tr>
</table></td></tr></table></body></html>`;
}

/** The alert to Terravana for every enquiry. Replying to it answers the visitor. */
export function enquiryAlert(e: Enquiry, ref: string): Email {
  const table = rows(e)
    .map(([k, v]) => `<tr><td style="padding:6px 16px 6px 0;color:#666;vertical-align:top;white-space:nowrap">${esc(k)}</td><td style="padding:6px 0">${esc(v)}</td></tr>`)
    .join("");
  const wa = e.phone.replace(/\D/g, "");
  return {
    subject: `New enquiry: ${serviceLabel(e.service)} from ${e.fullName}`,
    html: layout(`<p style="margin:0 0 16px;font-size:20px;font-weight:bold">New enquiry</p>
<table role="presentation" cellpadding="0" cellspacing="0" style="font-size:15px">${table}</table>
<p style="margin:20px 0 6px;color:#666">Message</p>
<p style="margin:0;white-space:pre-wrap">${esc(e.message)}</p>
<p style="margin:24px 0 0">Reply to this email to answer ${esc(firstName(e.fullName))}${wa ? `, or <a href="https://wa.me/${wa}" style="color:#0f0f0f">message them on WhatsApp</a>` : ""}.</p>
<p style="margin:12px 0 0;font-size:12px;color:#666">Reference ${esc(ref)}</p>`),
    text: [
      "New enquiry",
      ...rows(e).map(([k, v]) => `${k}: ${v}`),
      "",
      "Message:",
      e.message,
      "",
      `Reply to this email to answer ${firstName(e.fullName)}.`,
      `Reference ${ref}`,
    ].join("\n"),
  };
}

/** The old contact page's "What happens next", word for word. */
const NEXT = [
  ["Preparation", "We review your inquiry and prepare a thoughtful response tailored to your needs."],
  ["Dialogue", "We reach out to discuss your travel vision and answer any questions you have."],
  ["Collaboration", "Once you're ready, we begin the collaborative process of curating your journey."],
] as const;

/** The confirmation to the visitor. */
export function enquiryConfirmation(e: Enquiry): Email {
  const name = firstName(e.fullName);
  const steps = NEXT.map(
    ([t, d], i) => `<tr><td style="padding:8px 14px 8px 0;vertical-align:top;font-weight:bold">0${i + 1}</td><td style="padding:8px 0"><strong>${t}</strong><br>${d}</td></tr>`,
  ).join("");
  return {
    subject: "We've received your enquiry",
    html: layout(`<p style="margin:0 0 16px;font-size:20px;font-weight:bold">Thank you, ${esc(name)}.</p>
<p style="margin:0 0 16px">We've received your enquiry about ${esc(serviceLabel(e.service).toLowerCase())}${e.destination ? ` for ${esc(e.destination)}` : ""}. Here is what happens next.</p>
<table role="presentation" cellpadding="0" cellspacing="0" style="font-size:15px">${steps}</table>
<p style="margin:20px 0 0">Need us sooner? <a href="https://wa.me/${SITE.whatsapp}" style="color:#0f0f0f">Chat with us on WhatsApp</a>, ${esc(SITE.hours)}.</p>
<p style="margin:20px 0 6px;color:#666">Your message</p>
<p style="margin:0;white-space:pre-wrap;color:#444">${esc(e.message)}</p>`),
    text: [
      `Thank you, ${name}.`,
      "",
      `We've received your enquiry about ${serviceLabel(e.service).toLowerCase()}${e.destination ? ` for ${e.destination}` : ""}. Here is what happens next.`,
      "",
      ...NEXT.map(([t, d], i) => `${i + 1}. ${t}: ${d}`),
      "",
      `Need us sooner? WhatsApp ${SITE.whatsappDisplay}, ${SITE.hours}.`,
      "",
      "Your message:",
      e.message,
    ].join("\n"),
  };
}
