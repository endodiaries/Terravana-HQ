import { cacheLife } from "next/cache";
import Image from "next/image";
import Link from "next/link";
import { CookieSettingsButton } from "@/components/analytics/Analytics";
import { SparkIcon } from "@/components/icons";
import { Logo } from "@/components/layout/Logo";
import { SocialLinks } from "@/components/layout/SocialLinks";
import { getPosts, getTestimonials } from "@/lib/content";
import { PHOTOS } from "@/lib/photos";
import { FOOTER_NAV, PLAN_TRIP_HREF, SITE, whatsappLink } from "@/lib/site";
import { Typed } from "@/components/motion/Typed";

const BIG_LINKS = [
  { label: "Services", href: "/services" },
  { label: "Destinations", href: "/destinations" },
  { label: "Packages", href: "/packages" },
  { label: "Contact", href: "/contact" },
];

/** Footer in the reference's style: a wide photo with the closing invitation, then big "+" links. */
export async function SiteFooter() {
  // Client stories and the journal join the Company links once something real is published.
  const [stories, posts] = await Promise.all([getTestimonials(), getPosts(1)]);
  const extra = [
    ...(stories.length ? [{ label: "Client stories", href: "/stories" }] : []),
    ...(posts.length ? [{ label: "Journal", href: "/journal" }] : []),
  ];
  const groups = FOOTER_NAV.map((g) =>
    g.title === "Company" && extra.length ? { ...g, links: [...g.links.slice(0, -1), ...extra, ...g.links.slice(-1)] } : g,
  );
  return (
    <footer className="border-t border-line">
      <div className="container-site pt-16 md:pt-28">
        <div className="relative isolate overflow-hidden">
          <Image
            src={PHOTOS.footer}
            alt=""
            sizes="(min-width: 1440px) 1360px, 100vw"
            className="absolute inset-0 -z-10 size-full object-cover"
          />
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/70 via-black/35 to-black/10" />
          <div className="flex min-h-[26rem] flex-col justify-end gap-8 p-6 md:min-h-[22rem] md:flex-row md:items-end md:justify-between md:p-10">
            <div className="max-w-xl">
              <h2 className="h-lg" data-type><Typed>Ready to start your journey?</Typed></h2>
              <p className="mt-4 text-lg text-white/80 [--type-start:800ms] [--type-step:14ms]" data-type>
                <Typed>Tell us your vision, and we&rsquo;ll curate an experience that exceeds your expectations.</Typed>
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href={PLAN_TRIP_HREF} className="btn btn-sun">
                Plan Your Trip
                <SparkIcon className="size-4" />
              </Link>
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                Speak to an Expert
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="container-site grid gap-12 py-16 md:grid-cols-[1fr_1.2fr_1fr] md:py-20">
        <div>
          <Logo tone="light" className="h-7 w-auto" />
          <p className="mt-5 max-w-xs text-[0.9375rem] text-soft">{SITE.description}</p>
          <SocialLinks className="-ml-3 mt-4 flex" />
        </div>

        <nav aria-label="Footer">
          <ul>
            {BIG_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="group inline-flex items-baseline text-[clamp(2.25rem,4.2vw,3.5rem)] leading-[1.08] font-semibold tracking-[-0.05em] transition-colors hover:text-sun"
                >
                  <span className="text-faint transition-colors group-hover:text-sun">+</span>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="space-y-8">
          <ul className="space-y-1 text-lg font-medium tracking-tight">
            <li>
              <a href={`mailto:${SITE.email}`} className="inline-flex min-h-11 items-center hover:text-sun">
                {SITE.email}
              </a>
            </li>
            <li>
              <a
                href={whatsappLink("Hello Terravana, I have a question.")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center hover:text-sun"
              >
                WhatsApp {SITE.whatsappDisplay}
              </a>
            </li>
            <li className="text-[0.9375rem] font-normal text-soft">{SITE.hours}</li>
          </ul>

          <div className="grid grid-cols-2 gap-6">
            {groups.map((group) => (
              <div key={group.title}>
                <h2 className="text-sm font-medium tracking-tight text-faint">{group.title}</h2>
                <ul className="mt-2">
                  {group.links.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} className="inline-flex min-h-11 items-center text-[0.9375rem] text-soft hover:text-white">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="container-site flex flex-col gap-2 pt-5 pb-24 text-sm text-faint sm:flex-row sm:items-center sm:justify-between sm:pr-24 sm:pb-5 lg:pr-28">
          <p>
            &copy; <CopyrightYear /> {SITE.legalName}. All rights reserved.
          </p>
          <ul className="flex gap-6">
            <li>
              <Link href="/privacy" className="inline-flex min-h-11 items-center hover:text-white">
                Privacy policy
              </Link>
            </li>
            {/* Terms of service come back once the owner sends them (never written for them). */}
            <li>
              <CookieSettingsButton className="inline-flex min-h-11 items-center hover:text-white" />
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}

/** Cached so the page can be prerendered; refreshes daily, so the year stays current. */
async function CopyrightYear() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}
