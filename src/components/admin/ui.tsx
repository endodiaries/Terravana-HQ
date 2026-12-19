import type { ReactNode } from "react";

/** Shared admin styles: plain, calm and large enough to tap. */
export const inputClass =
  "mt-2 block w-full min-h-12 border border-line bg-surface px-4 py-3 text-base text-white placeholder:text-faint hover:border-white/30 focus:border-sun focus:outline-none aria-invalid:border-[#ff8a7a]";

export function AdminTitle({ children, intro }: { children: ReactNode; intro?: ReactNode }) {
  return (
    <header className="mb-8">
      <h1 className="text-[clamp(1.75rem,3vw,2.5rem)] font-semibold tracking-[-0.04em]">{children}</h1>
      {intro ? <p className="mt-2 max-w-[60ch] text-soft">{intro}</p> : null}
    </header>
  );
}

const CHIP = {
  new: "bg-sun text-ink",
  "in-progress": "bg-[#4da3ff] text-ink",
  closed: "bg-surface-2 text-soft",
  live: "bg-[#5fd38d] text-ink",
  hidden: "bg-surface-2 text-soft",
} as const;

const CHIP_LABEL = { new: "New", "in-progress": "In progress", closed: "Closed", live: "Live", hidden: "Hidden" } as const;

export function Chip({ status }: { status: keyof typeof CHIP }) {
  return <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${CHIP[status]}`}>{CHIP_LABEL[status]}</span>;
}

export const dateTime = (iso: string) =>
  new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit", timeZone: "Africa/Lagos" }).format(new Date(iso));
