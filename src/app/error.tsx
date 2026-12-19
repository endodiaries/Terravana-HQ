"use client";

import Link from "next/link";
import { useEffect } from "react";
import { SITE, whatsappLink } from "@/lib/site";

/** Shown if a page fails to load. The visitor can try again or reach the team directly. */
export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);
  return (
    <section className="container-site page-top pb-24">
      <p className="section-label">Something went wrong</p>
      <h1 className="h-xl mt-6 max-w-[18ch]">This page did not load</h1>
      <p className="lead mt-6 max-w-[44ch] text-soft">Please try again. If it keeps happening, message us and we will help straight away.</p>
      <div className="mt-10 flex flex-wrap gap-3">
        <button type="button" onClick={reset} className="btn btn-sun">
          Try again
        </button>
        <a href={whatsappLink("Hello Terravana, a page on your website did not load.")} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
          WhatsApp {SITE.whatsappDisplay}
        </a>
        <Link href="/" className="btn btn-ghost">
          Home
        </Link>
      </div>
    </section>
  );
}
