import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRightIcon } from "@/components/icons";
import { Cells, Section } from "@/components/page/Cells";
import { PageIntro } from "@/components/page/PageIntro";
import { getPackages, type Package } from "@/lib/content";
import { formatStartingPrice } from "@/lib/format";

export const metadata: Metadata = {
  title: "Packages",
  description:
    "Visa-only, travel + visa and corporate packages from Terravana. Bundled services for seamless travel, with custom quotes based on your needs.",
  alternates: { canonical: "/packages" },
};

const GROUPS = [
  {
    category: "visa",
    id: "visa-packages",
    label: "Visa support",
    title: "Visa-only packages",
    intro: "Focused support for travelers who need documentation and application assistance.",
  },
  {
    category: "travel-visa",
    id: "travel-visa-packages",
    label: "Bundled value",
    title: "Travel + visa packages",
    intro: "Combined services for a seamless experience.",
  },
  {
    category: "corporate",
    id: "corporate-packages",
    label: "Corporate",
    title: "Corporate packages",
    intro: "Tailored for organizations and business travelers.",
  },
] as const;

function toCell(p: Package, showPrice: boolean) {
  return {
    title: p.name,
    text: showPrice ? `Starting from: ${formatStartingPrice(p.starting_price_usd)}` : undefined,
    list: p.includes,
    href: `/contact?service=package&package=${encodeURIComponent(p.name)}`,
    linkLabel: "Request a quote",
  };
}

export default async function PackagesPage() {
  const packages = await getPackages();

  return (
    <>
      <PageIntro
        crumbs={[{ label: "Packages" }]}
        label="Packages"
        title="Curated packages"
        intro="Bundled services for seamless travel. Custom quotes based on your needs."
      />

      {GROUPS.map((group) => {
        const items = packages.filter((p) => p.category === group.category);
        if (!items.length) return null;
        return (
          <Section key={group.id} id={group.id} label={group.label} title={group.title} intro={group.intro}>
            <Cells cols={items.length === 2 ? 2 : 3} items={items.map((p) => toCell(p, group.category === "travel-visa"))} />
          </Section>
        );
      })}

      <Section id="custom" label="Custom" title="Custom experiences" intro="Designed around you. No templates. No shortcuts.">
        <div className="container-site">
          <Link href="/contact?service=custom" className="btn btn-sun">
            Start Your Custom Experience
            <ArrowRightIcon className="size-4" />
          </Link>
        </div>
      </Section>
    </>
  );
}
