import type { Metadata } from "next";
import Link from "next/link";
import { whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <section className="container-site flex flex-col items-center py-24 text-center md:py-36">
      <p className="eyebrow">Page not found</p>
      <h1 className="mt-5 max-w-2xl text-4xl md:text-6xl">
        This page took a <span className="accent">detour</span>
      </h1>
      <p className="mt-5 max-w-md text-lg text-muted">
        It may have moved, or the link may be wrong. Let&rsquo;s get you back on your way.
      </p>
      <div className="mt-10 flex flex-wrap justify-center gap-3">
        <Link href="/" className="btn btn-primary">
          Back to home
        </Link>
        <a href={whatsappLink("Hello Terravana, I couldn't find a page on your website.")} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
          Ask us on WhatsApp
        </a>
      </div>
    </section>
  );
}
