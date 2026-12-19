import type { Metadata } from "next";
import { Suspense } from "react";
import { MailIcon, WhatsAppIcon } from "@/components/icons";
import { SocialLinks } from "@/components/layout/SocialLinks";
import { Cells, Section } from "@/components/page/Cells";
import { PageIntro } from "@/components/page/PageIntro";
import { SITE, whatsappLink } from "@/lib/site";
import { EnquiryForm, PrefilledEnquiryForm } from "./EnquiryForm";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Plan your trip or start a visa application with Terravana. Send an enquiry, email hello@terravanahq.com or chat with us on WhatsApp, Monday to Saturday, 9am to 6pm.",
  alternates: { canonical: "/contact" },
};

/** The old contact page's "What happens next", word for word. */
const NEXT = [
  { title: "Preparation", text: "We review your inquiry and prepare a thoughtful response tailored to your needs." },
  { title: "Dialogue", text: "We reach out to discuss your travel vision and answer any questions you have." },
  { title: "Collaboration", text: "Once you're ready, we begin the collaborative process of curating your journey." },
];

export default function ContactPage() {
  return (
    <>
      <PageIntro
        crumbs={[{ label: "Contact" }]}
        label="Let's talk"
        title="Start a journey"
        intro="Tell us your vision. No pressure. Just clarity and confidence."
      />

      <section aria-labelledby="enquiry" className="container-site">
        <div className="grid border-t border-line lg:grid-cols-[1fr_2fr]">
          <aside aria-label="Other ways to reach us" className="border-line py-10 lg:border-r lg:py-14 lg:pr-10">
            <h2 id="enquiry" className="h-md">
              We&apos;d love to hear from you
            </h2>
            <p className="mt-4 max-w-[36ch] text-soft">
              Tell us your vision, and we&apos;ll curate an experience that exceeds your expectations.
            </p>
            <ul className="mt-10 grid gap-6 text-[0.9375rem]">
              <li>
                <p className="text-faint">Email us</p>
                <a href={`mailto:${SITE.email}`} className="mt-1 inline-flex min-h-11 items-center gap-2 font-semibold hover:text-sun">
                  <MailIcon className="size-4" />
                  {SITE.email}
                </a>
              </li>
              <li>
                <p className="text-faint">WhatsApp: chat with us directly</p>
                <a
                  href={whatsappLink("Hello Terravana, I'd like to plan a trip.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-flex min-h-11 items-center gap-2 font-semibold hover:text-sun"
                >
                  <WhatsAppIcon className="size-4" />
                  {SITE.whatsappDisplay}
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </li>
              <li>
                <p className="text-faint">Availability</p>
                <p className="mt-1 font-semibold">{SITE.hours}</p>
              </li>
              <li>
                <p className="text-faint">Follow us</p>
                <div className="mt-2">
                  <SocialLinks />
                </div>
              </li>
            </ul>
          </aside>

          <div className="py-10 lg:py-14 lg:pl-10">
            <Suspense fallback={<EnquiryForm />}>
              <PrefilledEnquiryForm />
            </Suspense>
          </div>
        </div>
      </section>

      <Section id="next-steps" label="Next steps" title="What happens next">
        <Cells cols={3} numbered items={NEXT} />
      </Section>
    </>
  );
}
