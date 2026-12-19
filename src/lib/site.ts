/**
 * Terravana's contact details, links and menus. Everything here comes from the old site
 * (terravanahq.com) or the owner's decisions of 18 Dec 2026. In phase 8 these move to Admin.
 */

/** The public address, without a trailing slash. Set NEXT_PUBLIC_SITE_URL once the domain points here. */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://terravanahq.com").replace(/\/$/, "");

export const SITE = {
  name: "Terravana",
  legalName: "Terravana Lifestyle Limited",
  tagline: "Luxury Travel & Lifestyle",
  description:
    "Premium lifestyle and travel solutions. Curated experiences, visa support, and seamless travel planning.",
  email: "hello@terravanahq.com",
  /** International format without "+" or spaces, as wa.me expects. */
  whatsapp: "2348082339510",
  whatsappDisplay: "+234 808 233 9510",
  hours: "Mon – Sat, 9am – 6pm",
} as const;

export type SocialLink = { label: string; href: string; icon: "instagram" | "facebook" | "tiktok" };

/** TikTok appears once the owner sends the link (revamp plan, item 3). */
const TIKTOK_URL = process.env.NEXT_PUBLIC_TIKTOK_URL ?? "";

export const SOCIAL_LINKS: SocialLink[] = [
  { label: "Instagram", href: "https://instagram.com/terravanahq", icon: "instagram" },
  { label: "Facebook", href: "https://facebook.com/terravanahq", icon: "facebook" },
  ...(TIKTOK_URL ? [{ label: "TikTok", href: TIKTOK_URL, icon: "tiktok" as const }] : []),
];

/** A wa.me link with a message already written, so visitors only press send. */
export function whatsappLink(message = "Hello Terravana, I'd like to speak to an expert.") {
  return `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(message)}`;
}

/** The enquiry form, opened with the right service chosen (phase 6). */
export const PLAN_TRIP_HREF = "/contact?service=travel-planning";
export const START_APPLICATION_HREF = "/contact?service=visa";

export type NavLink = { label: string; href: string };
export type NavItem = NavLink & { children?: NavLink[] };

export const MAIN_NAV: NavItem[] = [
  {
    label: "Services",
    href: "/services",
    children: [
      { label: "Flight booking", href: "/services/flight-booking" },
      { label: "Hotel reservations", href: "/services/hotel-reservations" },
      { label: "Visa processing", href: "/visa-services" },
      { label: "Travel planning", href: "/services/travel-planning" },
      { label: "All services", href: "/services" },
    ],
  },
  { label: "Destinations", href: "/destinations" },
  { label: "Packages", href: "/packages" },
  { label: "Experiences", href: "/experiences" },
  { label: "Corporate", href: "/corporate" },
  { label: "About", href: "/about" },
];

export const FOOTER_NAV: { title: string; links: NavLink[] }[] = [
  {
    title: "Services",
    links: [
      { label: "Flight booking", href: "/services/flight-booking" },
      { label: "Hotel reservations", href: "/services/hotel-reservations" },
      { label: "Visa processing", href: "/visa-services" },
      { label: "Travel planning", href: "/services/travel-planning" },
      { label: "Packages", href: "/packages" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About us", href: "/about" },
      { label: "Destinations", href: "/destinations" },
      { label: "Experiences", href: "/experiences" },
      { label: "Corporate & private", href: "/corporate" },
      { label: "How it works", href: "/how-it-works" },
      { label: "Contact", href: "/contact" },
    ],
  },
];
