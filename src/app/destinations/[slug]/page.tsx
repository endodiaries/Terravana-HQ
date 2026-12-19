import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { highlights, planHref } from "@/components/home/DestinationsGrid";
import { ArrowRightIcon } from "@/components/icons";
import { Breadcrumbs } from "@/components/page/Breadcrumbs";
import { Cells, Section } from "@/components/page/Cells";
import { DestinationApproach } from "@/components/page/DestinationApproach";
import { getDestination, getDestinations, getExperiences } from "@/lib/content";
import { formatStartingPrice } from "@/lib/format";
import { cloudinaryUrl } from "@/lib/cloudinary";
import { destinationPhoto, imgProps } from "@/lib/photo";
import { whatsappLink } from "@/lib/site";

export async function generateStaticParams() {
  const destinations = await getDestinations();
  return destinations.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: PageProps<"/destinations/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const d = await getDestination(slug);
  if (!d) return {};
  const price = d.starting_price_usd ? ` Starting from ${formatStartingPrice(d.starting_price_usd)}.` : "";
  return {
    title: `${d.name} trips`,
    description: `${d.name} with Terravana: ${d.summary.toLowerCase()}.${price} Curated, stress-free travel planned around you.`,
    alternates: { canonical: `/destinations/${slug}` },
  };
}

/** Streams in, so the page can be rebuilt with fresh content right after an edit in the admin. */
export default function DestinationPage({ params }: PageProps<"/destinations/[slug]">) {
  return (
    <Suspense fallback={<div className="container-site page-top min-h-dvh" aria-hidden="true" />}>
      <DestinationContent params={params} />
    </Suspense>
  );
}

async function DestinationContent({ params }: { params: PageProps<"/destinations/[slug]">["params"] }) {
  const { slug } = await params;
  const [d, all, experiences] = await Promise.all([getDestination(slug), getDestinations(), getExperiences()]);
  if (!d) notFound();

  const photo = destinationPhoto(d, 2000, 857);
  const gallery = d.gallery_public_ids.map((id) => cloudinaryUrl(id, { width: 1200, height: 900 })).filter((u): u is string => Boolean(u));
  const others = all.filter((o) => o.slug !== d.slug);
  const plan = planHref(d.name);

  return (
    <>
      <header className="container-site page-top pb-12 md:pb-16">
        <Breadcrumbs items={[{ label: "Destinations", href: "/destinations" }, { label: d.name }]} />
        <div className="mt-10 grid gap-10 md:mt-16 lg:grid-cols-[3fr_1fr] lg:items-end lg:gap-16">
          <div>
            <p className="section-label">Destination</p>
            <h1 className="mt-6 text-[clamp(2.5rem,9vw,9rem)] leading-[0.95] font-semibold tracking-[-0.055em] text-balance break-words">{d.name}</h1>
            <p className="lead mt-6 max-w-[44ch] text-soft">{d.summary}.</p>
          </div>

          {/* The price box, like the reference's trip pages. */}
          <aside aria-label={`Plan a trip to ${d.name}`} className="border border-line bg-surface p-6">
            <p className="text-sm text-soft">Starting from</p>
            <p className="mt-1 text-[2.5rem] leading-none font-semibold tracking-[-0.05em] tabular-nums">
              {formatStartingPrice(d.starting_price_usd)}
            </p>
            <p className="mt-4 text-sm text-soft">Custom quotes based on your needs.</p>
            <div className="mt-6 grid gap-3">
              <Link href={plan} className="btn btn-sun justify-center">
                Plan this trip
                <ArrowRightIcon className="size-4" />
              </Link>
              <a
                href={whatsappLink(`Hello Terravana, I'd like to plan a trip to ${d.name}.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost justify-center"
              >
                Speak to an Expert
              </a>
            </div>
          </aside>
        </div>
      </header>

      {photo ? (
        <div className="container-site">
          <div className="aspect-[4/3] overflow-hidden sm:aspect-[16/9] lg:aspect-[21/9]">
            <Image
              {...imgProps(photo, 2000, 857)}
              alt={photo.alt}
              priority
              sizes="(min-width: 1440px) 1360px, 100vw"
              className="hero-photo size-full object-cover"
            />
          </div>
        </div>
      ) : null}

      <Section id="expect" label="What to expect" title={`${d.name}, curated by Terravana`} intro={d.description || undefined}>
        <Cells cols={3} numbered items={highlights(d.summary).map((h) => ({ title: h }))} />
      </Section>

      {gallery.length ? (
        <Section id="gallery" label="Gallery" title={`${d.name} in pictures`}>
          <ul className="container-site grid grid-cols-2 gap-2 md:grid-cols-3 md:gap-4">
            {gallery.map((src, i) => (
              <li key={src} className="aspect-[4/3] overflow-hidden" data-reveal>
                <Image src={src} alt={`${d.name}, photo ${i + 1} of ${gallery.length}`} width={1200} height={900} sizes="(min-width: 768px) 30vw, 50vw" className="size-full object-cover" />
              </li>
            ))}
          </ul>
        </Section>
      ) : null}

      <Section
        id="ways"
        label="Ways to travel"
        title={`Experience ${d.name} your way`}
        intro="Every experience is fully curated, flexible, and personal."
      >
        <Cells
          cols={3}
          items={experiences.map((e) => ({
            title: e.name,
            text: e.summary,
            href: `/contact?service=travel-planning&destination=${encodeURIComponent(d.name)}&interest=${encodeURIComponent(e.name)}`,
            linkLabel: "Ask about this",
          }))}
        />
      </Section>

      <DestinationApproach />

      <Section id="other-destinations" label="Keep exploring" title="Other destinations">
        <ul className="container-site grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 xl:grid-cols-5">
          {others.map((o) => {
            const p = destinationPhoto(o, 600, 750);
            return (
              <li key={o.id} data-reveal>
                <Link href={`/destinations/${o.slug}`} className="group block">
                  {p ? (
                    <div className="aspect-[4/5] overflow-hidden">
                      <Image
                        {...imgProps(p, 600, 750)}
                        alt=""
                        sizes="(min-width: 1280px) 18vw, (min-width: 768px) 30vw, 50vw"
                        className="size-full object-cover transition-transform duration-700 ease-(--ease-brand) group-hover:scale-[1.03]"
                      />
                    </div>
                  ) : null}
                  <h3 className="mt-4 text-lg font-semibold tracking-tight group-hover:text-sun">{o.name}</h3>
                  <p className="mt-1 text-[0.9375rem] text-soft tabular-nums">
                    {o.starting_price_usd ? "from " : ""}
                    {formatStartingPrice(o.starting_price_usd)}
                  </p>
                </Link>
              </li>
            );
          })}
        </ul>
      </Section>
    </>
  );
}
