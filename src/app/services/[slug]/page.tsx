import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { notFound, permanentRedirect } from "next/navigation";
import { ArrowRightIcon } from "@/components/icons";
import { ServicesGrid } from "@/components/home/ServicesGrid";
import { Cells, Section } from "@/components/page/Cells";
import { PageIntro } from "@/components/page/PageIntro";
import { WidePhoto } from "@/components/page/WidePhoto";
import { getPackages, getService, getServices } from "@/lib/content";
import { formatStartingPrice } from "@/lib/format";
import { SERVICE_PHOTOS } from "@/lib/photos";
import { whatsappLink } from "@/lib/site";

/** The main services with a page of their own here. Visa processing has /visa-services. */
const SLUGS = ["flight-booking", "hotel-reservations", "travel-planning"] as const;

export function generateStaticParams() {
  return SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const service = await getService(slug);
  if (!service || service.kind !== "main") return {};
  return {
    title: service.title,
    description: service.summary,
    alternates: { canonical: `/services/${slug}` },
  };
}

/** The old site's "What happens next", word for word. */
const NEXT_STEPS = [
  { title: "Preparation", text: "We review your inquiry and prepare a thoughtful response tailored to your needs." },
  { title: "Dialogue", text: "We reach out to discuss your travel vision and answer any questions you have." },
  { title: "Collaboration", text: "Once you're ready, we begin the collaborative process of curating your journey." },
];

/** Streams in, so the page can be rebuilt with fresh content right after an edit in the admin. */
export default function ServicePage({ params }: PageProps<"/services/[slug]">) {
  return (
    <Suspense fallback={<div className="container-site page-top min-h-dvh" aria-hidden="true" />}>
      <ServiceContent params={params} />
    </Suspense>
  );
}

async function ServiceContent({ params }: { params: PageProps<"/services/[slug]">["params"] }) {
  const { slug } = await params;
  if (slug === "visa-processing") permanentRedirect("/visa-services");
  if (!(SLUGS as readonly string[]).includes(slug)) notFound();

  const [service, main, packages] = await Promise.all([getService(slug), getServices("main"), getPackages()]);
  if (!service) notFound();

  const photo = SERVICE_PHOTOS[slug];
  const others = main.filter((s) => s.slug !== slug);
  const combos = packages.filter((p) => p.category === "travel-visa");
  const enquiry = `/contact?service=${slug}`;

  return (
    <>
      <PageIntro
        crumbs={[{ label: "Services", href: "/services" }, { label: service.title }]}
        label="Services"
        title={service.title}
        intro={service.summary}
      >
        <Link href={enquiry} className="btn btn-sun">
          Get started
          <ArrowRightIcon className="size-4" />
        </Link>
        <a
          href={whatsappLink(`Hello Terravana, I'd like help with ${service.title.toLowerCase()}.`)}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-ghost"
        >
          Speak to an Expert
        </a>
      </PageIntro>

      {photo ? <WidePhoto src={photo.src} alt={photo.alt} priority /> : null}

      {service.includes.length ? (
        <Section id="included" label="What's included" title={`What our ${service.title.toLowerCase()} covers`}>
          <Cells cols={service.includes.length >= 4 ? 4 : 3} numbered items={service.includes.map((line) => ({ title: line }))} />
        </Section>
      ) : null}

      <Section id="next-steps" label="How to get started" title="What happens next" intro="Tell us your vision. No pressure. Just clarity and confidence.">
        <Cells cols={3} numbered items={NEXT_STEPS} />
        <div className="container-site mt-10">
          <Link href={enquiry} className="btn btn-sun">
            Send your request
            <ArrowRightIcon className="size-4" />
          </Link>
        </div>
      </Section>

      {combos.length ? (
        <Section
          id="combine"
          label="Bundled value"
          title="Pair it with a visa"
          intro="Combine visa services with complete travel planning for a seamless experience."
        >
          <Cells
            cols={3}
            items={combos.map((p) => ({
              title: p.name,
              text: `Starting from: ${formatStartingPrice(p.starting_price_usd)}`,
              list: p.includes,
              href: `/contact?service=package&package=${encodeURIComponent(p.name)}`,
              linkLabel: "Request a quote",
            }))}
          />
        </Section>
      ) : null}

      <Section id="other-services" label="Also from Terravana" title="Other services">
        <ServicesGrid services={others} intro={false} />
      </Section>
    </>
  );
}
