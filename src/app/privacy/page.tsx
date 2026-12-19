import type { Metadata } from "next";
import { PageIntro } from "@/components/page/PageIntro";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy policy",
  description: "How Terravana collects, uses and protects the personal information you share with us.",
  alternates: { canonical: "/privacy" },
};

/**
 * The old site's privacy policy, word for word, with the owner's email (18 Dec 2026) and a
 * factual list of the services the new website uses. Have it reviewed before launch.
 */
const SECTIONS: { title: string; text?: string; list?: string[]; after?: string }[] = [
  {
    title: "Information we collect",
    text: "We may collect personal information that you voluntarily provide to us, including but not limited to:",
    list: [
      "Full name",
      "Email address",
      "Phone number or WhatsApp contact",
      "Travel preferences and destination details",
      "Visa-related information provided for advisory purposes",
      "Any other information you submit through our contact forms or communications",
    ],
  },
  {
    title: "How we use your information",
    text: "We use your information strictly for legitimate business purposes, including:",
    list: [
      "Responding to inquiries and consultation requests",
      "Providing travel planning and visa advisory services",
      "Preparing personalized travel or service proposals",
      "Communicating updates related to your request or booking",
      "Improving our website and services",
    ],
  },
  {
    title: "Visa and travel information",
    text: "Any visa-related information you provide is used solely to assess eligibility, offer guidance, and support your application process. Terravana does not guarantee visa approvals and does not represent immigration authorities. All decisions remain at the discretion of the relevant embassies or consulates.",
  },
  {
    title: "Sharing of information",
    text: "We do not sell, rent, or trade your personal information. Your information may be shared only when necessary with trusted partners or service providers involved in delivering your requested services, such as airlines, accommodation providers, or visa support partners, and only to the extent required.",
  },
  {
    title: "Services that run this website",
    text: "To run this website we use a small number of service providers, who handle your information only on our behalf:",
    list: [
      "Supabase stores the enquiries you send through our form.",
      "Resend sends our emails, including the confirmation after you send an enquiry.",
      "Cloudinary stores and delivers the photos on this website.",
      "Google Analytics measures how visitors use the website, only if you agree to analytics cookies.",
    ],
  },
  {
    title: "Data security",
    text: "We take reasonable technical and organizational measures to protect your personal information against unauthorized access, loss, misuse, or disclosure. However, no method of transmission over the internet is completely secure.",
  },
  {
    title: "Cookies",
    text: "Our website may use cookies or similar technologies to enhance user experience and understand how visitors interact with our site. Analytics cookies are only set if you agree to them, and you can change your choice at any time with “Cookie settings” at the foot of every page. You can also adjust your browser settings to refuse cookies if you prefer.",
  },
  {
    title: "Your rights",
    text: "You have the right to request access to, correction of, or deletion of your personal information held by us, subject to applicable legal and operational requirements.",
  },
];

export default function PrivacyPage() {
  return (
    <>
      <PageIntro
        crumbs={[{ label: "Privacy policy" }]}
        label="Legal"
        title="Privacy policy"
        intro="How we handle your data with the same care we handle your journeys."
      />
      <div className="container-site grid pb-8 lg:grid-cols-[1fr_3fr]">
        <div className="max-w-[68ch] text-[1.0625rem] leading-[1.7] text-white/85 lg:col-start-2">
          <p className="text-sm text-faint">Last updated: 19 December 2026</p>
          <p className="mt-6">
            Terravana (“we”, “our”, or “us”) respects your privacy and is committed to protecting the personal information you share with us. This Privacy Policy
            explains how we collect, use, disclose, and safeguard your information when you interact with our website, services, and communications.
          </p>

          <nav aria-label="On this page" className="mt-10 border-t border-line pt-6">
            <p className="text-sm text-faint">On this page</p>
            <ol className="mt-3 grid gap-1 sm:grid-cols-2">
              {[...SECTIONS.map((s) => s.title), "Contact us"].map((t, i) => (
                <li key={t}>
                  <a href={`#s${i + 1}`} className="inline-flex min-h-11 items-center gap-3 text-[0.9375rem] text-soft hover:text-white">
                    <span className="text-faint tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                    {t}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          {SECTIONS.map((s, i) => (
            <section key={s.title} id={`s${i + 1}`} aria-labelledby={`s${i + 1}-h`} className="mt-12 border-t border-line pt-8">
              <h2 id={`s${i + 1}-h`} className="h-md">
                <span className="mr-3 text-faint tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                {s.title}
              </h2>
              {s.text ? <p className="mt-4">{s.text}</p> : null}
              {s.list ? (
                <ul className="mt-4 border-t border-line">
                  {s.list.map((item) => (
                    <li key={item} className="flex items-start gap-4 border-b border-line py-3">
                      <span aria-hidden="true" className="mt-2.5 size-2 shrink-0 bg-sun" />
                      {item}
                    </li>
                  ))}
                </ul>
              ) : null}
            </section>
          ))}

          <section id={`s${SECTIONS.length + 1}`} aria-labelledby="contact-h" className="mt-12 border-t border-line pt-8">
            <h2 id="contact-h" className="h-md">
              <span className="mr-3 text-faint tabular-nums">{String(SECTIONS.length + 1).padStart(2, "0")}</span>
              Contact us
            </h2>
            <p className="mt-4">If you have any questions about this Privacy Policy or how we handle your personal information, please contact us at:</p>
            <p className="mt-4">
              {SITE.legalName}
              <br />
              Email:{" "}
              <a href={`mailto:${SITE.email}`} className="link">
                {SITE.email}
              </a>
            </p>
          </section>
        </div>
      </div>
    </>
  );
}
