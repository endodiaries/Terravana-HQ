import { cacheLife } from "next/cache";
import Link from "next/link";
import { ArrowRightIcon, MailIcon, WhatsAppIcon } from "@/components/icons";
import { Logo } from "@/components/layout/Logo";
import { SocialLinks } from "@/components/layout/SocialLinks";
import { FOOTER_NAV, PLAN_TRIP_HREF, SITE, whatsappLink } from "@/lib/site";

/** Night footer: a closing invitation, then the logo, links, contact details and social links. */
export function SiteFooter() {
  return (
    <footer className="bg-night text-white">
      <div className="container-site border-b border-white/10 py-16 md:py-24">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-6xl">
              Ready to start your <span className="accent text-sun">journey</span>?
            </h2>
            <p className="mt-5 max-w-xl text-lg text-white/70">
              Tell us your vision, and we&rsquo;ll curate an experience that exceeds your expectations.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href={PLAN_TRIP_HREF} className="btn btn-primary">
              Plan Your Trip
              <ArrowRightIcon className="size-4" />
            </Link>
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn btn-outline-light">
              Speak to an Expert
            </a>
          </div>
        </div>
      </div>

      <div className="container-site grid grid-cols-2 gap-x-6 gap-y-12 py-14 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div className="col-span-2 lg:col-span-1">
          <Logo tone="light" className="h-8 w-auto" />
          <p className="mt-5 max-w-xs text-[0.9375rem] text-white/60">{SITE.description}</p>
          <SocialLinks className="-ml-3 mt-5 flex" />
        </div>

        {FOOTER_NAV.map((group) => (
          <nav key={group.title} aria-label={group.title}>
            <h2 className="text-sm font-semibold tracking-normal text-white/50">{group.title}</h2>
            <ul className="mt-3">
              {group.links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex min-h-11 items-center text-[0.9375rem] text-white/85 transition-colors hover:text-sun"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}

        <div className="col-span-2 lg:col-span-1">
          <h2 className="text-sm font-semibold tracking-normal text-white/50">Get in touch</h2>
          <ul className="mt-3 space-y-1 text-[0.9375rem]">
            <li>
              <a
                href={`mailto:${SITE.email}`}
                className="inline-flex min-h-11 items-center gap-2.5 text-white/85 transition-colors hover:text-sun"
              >
                <MailIcon className="size-4.5" />
                {SITE.email}
              </a>
            </li>
            <li>
              <a
                href={whatsappLink("Hello Terravana, I have a question.")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2.5 text-white/85 transition-colors hover:text-sun"
              >
                <WhatsAppIcon className="size-4.5" />
                {SITE.whatsappDisplay}
              </a>
            </li>
            <li className="pt-1 text-white/50">{SITE.hours}</li>
          </ul>
        </div>
      </div>

      <div className="container-site flex flex-col gap-3 border-t border-white/10 py-6 text-sm text-white/50 sm:flex-row sm:items-center sm:justify-between">
        <p>
          &copy; <CopyrightYear /> {SITE.legalName}. All rights reserved.
        </p>
        <ul className="flex gap-6">
          <li>
            <Link href="/privacy" className="inline-flex min-h-11 items-center hover:text-white">
              Privacy policy
            </Link>
          </li>
          <li>
            <Link href="/terms" className="inline-flex min-h-11 items-center hover:text-white">
              Terms
            </Link>
          </li>
        </ul>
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
