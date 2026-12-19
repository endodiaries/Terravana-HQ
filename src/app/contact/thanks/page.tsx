import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRightIcon } from "@/components/icons";
import { Cells, Section } from "@/components/page/Cells";
import { PageIntro } from "@/components/page/PageIntro";
import { whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Thank you",
  description: "Your enquiry is with Terravana.",
  robots: { index: false },
};

const NEXT = [
  { title: "Preparation", text: "We review your inquiry and prepare a thoughtful response tailored to your needs." },
  { title: "Dialogue", text: "We reach out to discuss your travel vision and answer any questions you have." },
  { title: "Collaboration", text: "Once you're ready, we begin the collaborative process of curating your journey." },
];

export default function ThanksPage() {
  return (
    <>
      <PageIntro
        crumbs={[{ label: "Contact", href: "/contact" }, { label: "Thank you" }]}
        label="Enquiry sent"
        title="Thank you. Your enquiry is with us."
        intro="We'll be in touch by email or WhatsApp."
      >
        <Link href="/destinations" className="btn btn-sun">
          Explore destinations
          <ArrowRightIcon className="size-4" />
        </Link>
        <a href={whatsappLink("Hello Terravana, I've just sent an enquiry.")} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
          Chat on WhatsApp
        </a>
      </PageIntro>
      <Section id="next-steps" label="Next steps" title="What happens next">
        <Cells cols={3} numbered items={NEXT} />
      </Section>
    </>
  );
}
