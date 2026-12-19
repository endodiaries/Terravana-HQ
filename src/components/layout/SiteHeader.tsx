"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { ChevronDownIcon, CloseIcon, MenuIcon, SparkIcon } from "@/components/icons";
import { Logo } from "@/components/layout/Logo";
import { SocialLinks } from "@/components/layout/SocialLinks";
import { MAIN_NAV, PLAN_TRIP_HREF, SITE, type NavItem } from "@/lib/site";

/** Pages that open with a full-screen photo, where the header starts see-through. */
const PHOTO_HEADER_PATHS = new Set(["/"]);

/**
 * Fixed header in the reference's style: cells divided by thin lines (logo | menu | Plan Your Trip),
 * see-through over a hero photo and dark with a blur once the page scrolls.
 */
export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const overPhoto = PHOTO_HEADER_PATHS.has(pathname) && !scrolled;
  const line = overPhoto ? "border-white/25" : "border-line";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 border-b transition-colors duration-300 ${
        overPhoto ? "bg-gradient-to-b from-black/35 to-transparent" : "bg-night/80 backdrop-blur-md"
      } ${line}`}
    >
      <div className="mx-auto flex h-16 max-w-[90rem] items-stretch lg:h-18">
        <div className={`flex items-center border-r ${line} pr-5 pl-4 md:pl-6 lg:w-55 lg:pl-10`}>
          <Logo priority tone="light" className="h-6 w-auto lg:h-7" />
        </div>

        <nav aria-label="Main" className="ml-auto hidden items-center pr-4 lg:flex">
          <ul className="flex items-center">
            {MAIN_NAV.map((item) => (
              <li key={item.href}>
                {item.children ? <DesktopDropdown item={item} /> : <DesktopLink item={item} />}
              </li>
            ))}
          </ul>
        </nav>

        <div className={`ml-auto flex items-stretch border-l ${line} lg:ml-0`}>
          <Link
            href={PLAN_TRIP_HREF}
            className="group hidden items-center gap-2 px-6 text-[0.9375rem] font-semibold tracking-tight transition-colors hover:text-sun sm:flex lg:px-10"
          >
            Plan Your Trip
            <SparkIcon className="size-4 transition-transform duration-300 group-hover:rotate-45" />
          </Link>
          <button
            type="button"
            className={`inline-flex w-16 items-center justify-center border-l ${line} sm:w-18 lg:hidden`}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen(true)}
          >
            <MenuIcon className="size-6" />
            <span className="sr-only">Open menu</span>
          </button>
        </div>
      </div>

      {menuOpen ? <MobileMenu onClose={() => setMenuOpen(false)} /> : null}
    </header>
  );
}

function isActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

const navLinkClass =
  "inline-flex min-h-11 items-center gap-1 px-3 text-[0.9375rem] font-semibold tracking-tight transition-colors hover:text-sun";

function DesktopLink({ item }: { item: NavItem }) {
  const pathname = usePathname();
  const active = isActive(pathname, item.href);
  return (
    <Link href={item.href} aria-current={active ? "page" : undefined} className={`${navLinkClass} ${active ? "text-sun" : ""}`}>
      {item.label}
    </Link>
  );
}

/** Opens on hover for mouse users and on click or Enter for touch and keyboard; Escape closes it. */
function DesktopDropdown({ item }: { item: NavItem }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const panelId = useId();
  const wrapRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  /** True while the menu is open because the mouse is over it, so a click then keeps it open. */
  const hoverOpened = useRef(false);
  const active = isActive(pathname, item.href) || item.children?.some((c) => isActive(pathname, c.href));

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    const onPointer = (e: PointerEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  return (
    <div
      ref={wrapRef}
      className="relative"
      onPointerEnter={(e) => {
        if (e.pointerType !== "mouse" || open) return;
        hoverOpened.current = true;
        setOpen(true);
      }}
      onPointerLeave={(e) => {
        if (e.pointerType !== "mouse") return;
        hoverOpened.current = false;
        setOpen(false);
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) setOpen(false);
      }}
    >
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => {
          if (hoverOpened.current) {
            hoverOpened.current = false;
            return;
          }
          setOpen((o) => !o);
        }}
        className={`${navLinkClass} ${active ? "text-sun" : ""}`}
      >
        {item.label}
        <ChevronDownIcon className={`size-4 transition-transform duration-200 ${open ? "rotate-180" : ""}`} />
      </button>
      <div id={panelId} hidden={!open} className="absolute left-0 top-full pt-3">
        <ul className="min-w-60 border border-line bg-surface p-2">
          {item.children?.map((child) => (
            <li key={child.href}>
              <Link
                href={child.href}
                onClick={() => setOpen(false)}
                aria-current={pathname === child.href ? "page" : undefined}
                className="flex min-h-11 items-center px-3.5 text-[0.9375rem] font-medium text-soft transition-colors hover:bg-surface-2 hover:text-white"
              >
                {child.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/** Full-screen menu for phones and tablets. Focus starts on Close; Escape or Close returns focus to the menu button. */
function MobileMenu({ onClose }: { onClose: () => void }) {
  const pathname = usePathname();
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = overflow;
      document.removeEventListener("keydown", onKey);
      previous?.focus();
    };
  }, [onClose]);

  const links = [
    ...MAIN_NAV,
    { label: "How it works", href: "/how-it-works" },
    { label: "Contact", href: "/contact" },
  ];

  return (
    <div
      id="mobile-menu"
      role="dialog"
      aria-modal="true"
      aria-label="Menu"
      className="fixed inset-0 z-50 flex h-dvh flex-col overflow-y-auto bg-night lg:hidden"
    >
      <div className="flex h-16 shrink-0 items-stretch border-b border-line">
        <div className="flex items-center border-r border-line pr-5 pl-4 md:pl-6">
          <Logo tone="light" className="h-6 w-auto" />
        </div>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          className="ml-auto inline-flex w-16 items-center justify-center border-l border-line sm:w-18"
        >
          <CloseIcon className="size-6" />
          <span className="sr-only">Close menu</span>
        </button>
      </div>

      <nav aria-label="Main" className="flex-1 px-4 pt-6 pb-10 md:px-6">
        <ul>
          {links.map((item) => (
            <li key={item.href} className="border-b border-line">
              <Link
                href={item.href}
                onClick={onClose}
                aria-current={pathname === item.href ? "page" : undefined}
                className="flex min-h-15 items-center gap-1 text-[2rem] font-semibold tracking-[-0.045em]"
              >
                <span className="text-faint">+</span>
                {item.label}
              </Link>
              {"children" in item && item.children ? (
                <ul className="grid grid-cols-2 gap-x-4 pb-3">
                  {item.children
                    .filter((c) => c.href !== item.href)
                    .map((child) => (
                      <li key={child.href}>
                        <Link href={child.href} onClick={onClose} className="flex min-h-11 items-center text-[0.9375rem] text-soft">
                          {child.label}
                        </Link>
                      </li>
                    ))}
                </ul>
              ) : null}
            </li>
          ))}
        </ul>

        <Link href={PLAN_TRIP_HREF} onClick={onClose} className="btn btn-sun mt-8 w-full">
          Plan Your Trip
          <SparkIcon className="size-4" />
        </Link>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 text-[0.9375rem] text-soft">
          <a href={`mailto:${SITE.email}`} className="link">
            {SITE.email}
          </a>
          <SocialLinks size="sm" />
        </div>
      </nav>
    </div>
  );
}
