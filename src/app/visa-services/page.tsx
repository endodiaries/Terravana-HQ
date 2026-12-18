import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRightIcon } from "@/components/icons";
import { Cells, Section } from "@/components/page/Cells";
import { PageIntro } from "@/components/page/PageIntro";
import { WidePhoto } from "@/components/page/WidePhoto";
import { getServices } from "@/lib/content";
import { PAGE_PHOTOS } from "@/lib/photos";
import { START_APPLICATION_HREF, whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Visa services",
  description:
    "Tourist, business, study and transit visas: eligibility checks, document checklists, application guidance and appointment support from Terravana.",
  alternates: { canonical: "/visa-services" },
};

/** The old site's visa process, word for word. */
const PROCESS = [
  { title: "Eligibility Review", text: "We assess your profile, travel history, and requirements." },
  { title: "Document Checklist", text: "Comprehensive list of everything needed for a complete application." },
  { title: "Application Guidance", text: "Form completion help and accuracy verification." },
  { title: "Appointment Support", text: "Scheduling and interview preparation assistance." },
  { title: "Follow-up", text: "Ongoing support and status tracking until approval." },
];

const COMBOS = [
  { name: "Visa + Flight + Hotel", text: "Complete travel package including visa support, flight booking, and accommodation. One point of contact." },
  { name: "Visa + Luxury Getaway", text: "Premium travel with visa support. Documentation handled while we curate your luxury experience." },
  { name: "Visa + Group Travel", text: "Group coordination with visa support for all participants. Seamless documentation and logistics." },
];

export default async function VisaServicesPage() {
  const visas = await getServices("visa");
  const photo = PAGE_PHOTOS.visa;

  return (
    <>
      <PageIntro
        crumbs={[{ label: "Services", href: "/services" }, { label: "Visa services" }]}
        label="Visa support"
        title="Visa support, done right"
        intro="Clear guidance, proper documentation, and end-to-end support."
      >
        <Link href={START_APPLICATION_HREF} className="btn btn-sun">
          Start Your Application
          <ArrowRightIcon className="size-4" />
        </Link>
        <a
          href={whatsappLink("Hello Terravana, I'd like help with a visa application.")}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-ghost"
        >
          Speak to an Expert
        </a>
      </PageIntro>

      <WidePhoto src={photo.src} alt={photo.alt} priority />

      <Section id="visa-services" label="Our services" title="Visa services we offer">
        <Cells cols={3} items={visas.map((s) => ({ title: s.title, text: s.summary }))} />
      </Section>

      <Section id="visa-process" label="The process" title="How we handle visas">
        <Cells cols={5} numbered items={PROCESS} />
        <div className="container-site mt-10">
          <p className="max-w-[60ch] border-l-2 border-sun pl-5 text-soft" role="note">
            <strong className="font-semibold text-white">Important: </strong>
            Terravana provides visa advisory and support services. We do not guarantee visa approval, as decisions are
            made solely by immigration authorities. We ensure professional, compliant guidance throughout.
          </p>
        </div>
      </Section>

      <Section
        id="visa-combos"
        label="Bundled value"
        title="Visa + travel combo"
        intro="Combine visa services with complete travel planning for a seamless experience."
      >
        <Cells
          cols={3}
          items={COMBOS.map((c) => ({
            title: c.name,
            text: c.text,
            href: `/contact?service=package&package=${encodeURIComponent(c.name)}`,
            linkLabel: "Request a quote",
          }))}
        />
        <div className="container-site mt-10">
          <Link href="/packages" className="link inline-flex min-h-11 items-center gap-2 font-semibold">
            View all packages
            <ArrowRightIcon className="size-4" />
          </Link>
        </div>
      </Section>
    </>
  );
}
