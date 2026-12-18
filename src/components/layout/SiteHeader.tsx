"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { ChevronDownIcon, CloseIcon, MenuIcon } from "@/components/icons";
import { Logo } from "@/components/layout/Logo";
import { SocialLinks } from "@/components/layout/SocialLinks";
import { MAIN_NAV, PLAN_TRIP_HREF, SITE, type NavItem } from "@/lib/site";

/** Sticky white header: logo, menu, social links and the Plan Your Trip button. */
export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 bg-white/95 backdrop-blur-sm transition-shadow duration-200 ${
        scrolled ? "shadow-[0_1px_0_var(--color-line)]" : ""
      }`}
    >
      <div className="container-site flex h-18 items-center justify-between gap-6">
        <Logo priority className="h-7 w-auto sm:h-8" />

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {MAIN_NAV.map((item) => (
              <li key={item.href}>
                {item.children ? <DesktopDropdown item={item} /> : <DesktopLink item={item} />}
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <SocialLinks className="hidden xl:flex" size="sm" />
          <Link href={PLAN_TRIP_HREF} className="btn btn-primary hidden sm:inline-flex">
            Plan Your Trip
          </Link>
          <button
            type="button"
            className="-mr-2 inline-flex size-11 items-center justify-center rounded-full lg:hidden"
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

function DesktopLink({ item }: { item: NavItem }) {
  const pathname = usePathname();
  const active = isActive(pathname, item.href);
  return (
    <Link
      href={item.href}
      aria-current={active ? "page" : undefined}
      className={`inline-flex min-h-11 items-center rounded-full px-3.5 text-[0.9375rem] font-medium transition-colors hover:bg-mist ${
        active ? "text-ink" : "text-ink/75 hover:text-ink"
      }`}
    >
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
        className={`inline-flex min-h-11 items-center gap-1 rounded-full px-3.5 text-[0.9375rem] font-medium transition-colors hover:bg-mist ${
          active ? "text-ink" : "text-ink/75 hover:text-ink"
        }`}
      >
        {item.label}
        <ChevronDownIcon className={`size-4 transition-transform duration-200 ${open ? "rotate-180" : ""}`} />
      </button>
      <div
        id={panelId}
        hidden={!open}
        className="absolute left-0 top-full pt-2"
      >
        <ul className="min-w-60 rounded-card border border-line bg-white p-2 shadow-[0_12px_32px_-12px_rgb(0_0_0/0.18)]">
          {item.children?.map((child) => (
            <li key={child.href}>
              <Link
                href={child.href}
                onClick={() => setOpen(false)}
                aria-current={pathname === child.href ? "page" : undefined}
                className="flex min-h-11 items-center rounded-xl px-3.5 text-[0.9375rem] text-ink/80 transition-colors hover:bg-mist hover:text-ink"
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

  return (
    <div
      id="mobile-menu"
      role="dialog"
      aria-modal="true"
      aria-label="Menu"
      className="fixed inset-0 z-50 flex h-dvh flex-col overflow-y-auto bg-white lg:hidden"
    >
      <div className="container-site flex h-18 shrink-0 items-center justify-between">
        <Logo className="h-7 w-auto sm:h-8" />
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          className="-mr-2 inline-flex size-11 items-center justify-center rounded-full"
        >
          <CloseIcon className="size-6" />
          <span className="sr-only">Close menu</span>
        </button>
      </div>

      <nav aria-label="Main" className="container-site flex-1 pt-4 pb-8">
        <ul className="divide-y divide-line border-y border-line">
          {MAIN_NAV.map((item) => (
            <li key={item.href} className="py-1">
              <Link
                href={item.href}
                onClick={onClose}
                aria-current={pathname === item.href ? "page" : undefined}
                className="flex min-h-14 items-center text-2xl font-semibold tracking-tight"
              >
                {item.label}
              </Link>
              {item.children ? (
                <ul className="grid grid-cols-2 gap-x-4 pb-3">
                  {item.children
                    .filter((c) => c.href !== item.href)
                    .map((child) => (
                      <li key={child.href}>
                        <Link
                          href={child.href}
                          onClick={onClose}
                          className="flex min-h-11 items-center text-[0.9375rem] text-ink/75"
                        >
                          {child.label}
                        </Link>
                      </li>
                    ))}
                </ul>
              ) : null}
            </li>
          ))}
          <li className="py-1">
            <Link href="/how-it-works" onClick={onClose} className="flex min-h-14 items-center text-2xl font-semibold tracking-tight">
              How it works
            </Link>
          </li>
          <li className="py-1">
            <Link href="/contact" onClick={onClose} className="flex min-h-14 items-center text-2xl font-semibold tracking-tight">
              Contact
            </Link>
          </li>
        </ul>

        <Link href={PLAN_TRIP_HREF} onClick={onClose} className="btn btn-primary mt-8 w-full">
          Plan Your Trip
        </Link>

        <div className="mt-8 flex items-center justify-between gap-4 text-[0.9375rem] text-muted">
          <a href={`mailto:${SITE.email}`} className="link">
            {SITE.email}
          </a>
          <SocialLinks size="sm" />
        </div>
      </nav>
    </div>
  );
}
