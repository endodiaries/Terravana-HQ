import Link from "next/link";
import { ArrowRightIcon } from "@/components/icons";

/** Shown while a section has no real content yet: one line and one clear next step. */
export function EmptyState({ text, href, label }: { text: string; href: string; label: string }) {
  return (
    <div className="container-site">
      <div className="border-t border-line py-12 md:py-16">
        <p className="max-w-[44ch] text-lg text-soft">{text}</p>
        <Link href={href} className="btn btn-sun mt-8">
          {label}
          <ArrowRightIcon className="size-4" />
        </Link>
      </div>
    </div>
  );
}
