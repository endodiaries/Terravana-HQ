import type { Metadata } from "next";
import Link from "next/link";
import { whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <section className="container-site page-top flex flex-col items-center pb-24 text-center md:pb-36">
      <p className="section-label">Page not found</p>
      <h1 className="h-xl mt-6 max-w-[16ch]">This page took a detour</h1>
      <p className="mt-5 max-w-md text-lg text-soft">
        It may have moved, or the link may be wrong. Let&rsquo;s get you back on your way.
      </p>
      <div className="mt-10 flex flex-wrap justify-center gap-3">
        <Link href="/" className="btn btn-sun">
          Back to home
        </Link>
        <a
          href={whatsappLink("Hello Terravana, I couldn't find a page on your website.")}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-ghost"
        >
          Ask us on WhatsApp
        </a>
      </div>
    </section>
  );
}
