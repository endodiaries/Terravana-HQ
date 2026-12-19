"use client";

import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";

/**
 * Google Analytics 4, only with consent. Nothing loads, and no cookie is set, until the visitor
 * presses Accept. With no NEXT_PUBLIC_GA_ID there is no banner at all (the site sets no
 * analytics cookies). "Cookie settings" in the footer reopens the choice.
 */
const GA_ID = process.env.NEXT_PUBLIC_GA_ID ?? "";
const KEY = "tv-cookie-choice";
export const OPEN_EVENT = "tv-cookie-settings";

type Gtag = (...args: unknown[]) => void;
declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: Gtag;
  }
}

function loadGa() {
  if (!GA_ID || window.gtag) return;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer!.push(arguments);
  };
  window.gtag("js", new Date());
  window.gtag("config", GA_ID, { send_page_view: false, anonymize_ip: true });
  const s = document.createElement("script");
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_ID)}`;
  document.head.appendChild(s);
}

function clearGaCookies() {
  for (const c of document.cookie.split(";")) {
    const name = c.split("=")[0].trim();
    if (name.startsWith("_ga")) {
      const host = location.hostname;
      for (const domain of [host, `.${host}`, `.${host.split(".").slice(-2).join(".")}`]) {
        document.cookie = `${name}=; Max-Age=0; path=/; domain=${domain}`;
      }
      document.cookie = `${name}=; Max-Age=0; path=/`;
    }
  }
}

const CHANGE_EVENT = "tv-cookie-choice-change";
const subscribe = (cb: () => void) => {
  window.addEventListener("storage", cb);
  window.addEventListener(CHANGE_EVENT, cb);
  return () => {
    window.removeEventListener("storage", cb);
    window.removeEventListener(CHANGE_EVENT, cb);
  };
};
/** "granted", "denied", "" (not chosen yet) in the browser; "unknown" while rendering on the server. */
const readChoice = () => localStorage.getItem(KEY) ?? "";

export function Analytics() {
  const path = usePathname();
  const choice = useSyncExternalStore(subscribe, readChoice, () => "unknown");
  const [reopened, setReopened] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const granted = choice === "granted";
  const open = Boolean(GA_ID) && (choice === "" || reopened);

  useEffect(() => {
    if (!GA_ID) return;
    const reopen = () => {
      setReopened(true);
      requestAnimationFrame(() => heading.current?.focus());
    };
    window.addEventListener(OPEN_EVENT, reopen);
    return () => window.removeEventListener(OPEN_EVENT, reopen);
  }, []);

  // Load only after consent; then one page view per page, including moves without a full reload.
  useEffect(() => {
    if (!granted) return;
    loadGa();
    window.gtag?.("event", "page_view", { page_path: path, page_location: location.href, page_title: document.title });
  }, [granted, path]);

  const choose = useCallback((ok: boolean) => {
    const hadLoaded = Boolean(window.gtag);
    localStorage.setItem(KEY, ok ? "granted" : "denied");
    window.dispatchEvent(new Event(CHANGE_EVENT));
    setReopened(false);
    if (!ok) {
      clearGaCookies();
      if (hadLoaded) location.reload(); // stop a script that already loaded
    }
  }, []);

  if (!GA_ID || !open) return null;
  return (
    <section
      aria-labelledby="cookie-title"
      className="fixed inset-x-3 bottom-3 z-[60] max-w-md border border-line bg-surface p-5 shadow-2xl sm:right-auto sm:left-5 sm:bottom-5"
    >
      <h2 id="cookie-title" ref={heading} tabIndex={-1} className="text-lg font-semibold tracking-tight focus:outline-none">
        Cookies
      </h2>
      <p className="mt-2 text-[0.9375rem] text-soft">
        May we use analytics cookies to see how visitors use this website? They help us improve it. We never sell your data.{" "}
        <a href="/privacy#s7" className="link text-white">
          Privacy policy
        </a>
      </p>
      <div className="mt-4 flex flex-wrap gap-3">
        <button type="button" onClick={() => choose(true)} className="btn btn-sun">
          Accept
        </button>
        <button type="button" onClick={() => choose(false)} className="btn btn-ghost">
          Decline
        </button>
      </div>
    </section>
  );
}

/** For the footer: shown only when analytics is set up. */
export function CookieSettingsButton({ className }: { className?: string }) {
  if (!GA_ID) return null;
  return (
    <button type="button" onClick={() => window.dispatchEvent(new Event(OPEN_EVENT))} className={className}>
      Cookie settings
    </button>
  );
}
