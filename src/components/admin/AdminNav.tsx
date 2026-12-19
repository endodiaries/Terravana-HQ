"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

export const ADMIN_GROUPS: { title: string; links: { href: string; label: string }[] }[] = [
  {
    title: "Enquiries",
    links: [
      { href: "/admin", label: "Overview" },
      { href: "/admin/enquiries", label: "Enquiries" },
    ],
  },
  {
    title: "Website",
    links: [
      { href: "/admin/destinations", label: "Destinations" },
      { href: "/admin/services", label: "Services" },
      { href: "/admin/packages", label: "Packages" },
      { href: "/admin/experiences", label: "Experiences" },
    ],
  },
  {
    title: "Stories",
    links: [
      { href: "/admin/stories", label: "Client stories" },
      { href: "/admin/journal", label: "Journal" },
      { href: "/admin/figures", label: "Figures" },
    ],
  },
];

const isActive = (path: string, href: string) => (href === "/admin" ? path === "/admin" : path === href || path.startsWith(`${href}/`));

function Links({ path }: { path: string }) {
  return (
    <div className="grid gap-6">
      {ADMIN_GROUPS.map((g) => (
        <div key={g.title}>
          <p className="px-3 text-xs font-medium tracking-tight text-faint">{g.title}</p>
          <ul className="mt-1">
            {g.links.map((l) => {
              const active = isActive(path, l.href);
              return (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    aria-current={active ? "page" : undefined}
                    className={`flex min-h-11 items-center px-3 text-[0.9375rem] ${active ? "bg-surface-2 font-semibold text-white" : "text-soft hover:bg-surface hover:text-white"}`}
                  >
                    {active ? <span aria-hidden="true" className="mr-2.5 size-2 bg-sun" /> : null}
                    {l.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </div>
  );
}

/** Laptops: a grouped sidebar. Phones: one "Menu" button that opens the same list. */
export function AdminNav() {
  const path = usePathname();
  const details = useRef<HTMLDetailsElement>(null);
  const current = ADMIN_GROUPS.flatMap((g) => g.links).find((l) => isActive(path, l.href));

  useEffect(() => {
    if (details.current) details.current.open = false;
  }, [path]);

  return (
    <nav aria-label="Admin">
      <details ref={details} className="group border border-line lg:hidden">
        <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between px-4 font-semibold">
          <span>
            Menu <span className="font-normal text-soft">· {current?.label ?? "Admin"}</span>
          </span>
          <span aria-hidden="true" className="transition-transform group-open:rotate-45">
            +
          </span>
        </summary>
        <div className="border-t border-line p-2">
          <Links path={path} />
        </div>
      </details>
      <div className="hidden lg:block">
        <Links path={path} />
      </div>
    </nav>
  );
}
