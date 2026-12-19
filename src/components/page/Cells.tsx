import Link from "next/link";
import type { ReactNode } from "react";
import { SparkIcon } from "@/components/icons";
import { Typed } from "@/components/motion/Typed";

export type Cell = {
  title: string;
  text?: ReactNode;
  list?: string[];
  href?: string;
  linkLabel?: string;
};

const COLS = {
  2: "md:grid-cols-2",
  3: "md:grid-cols-2 lg:grid-cols-3",
  4: "sm:grid-cols-2 xl:grid-cols-4",
  5: "sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5",
} as const;

/**
 * Cells divided by thin lines, like the reference's grids. The wrapper hides the last column's
 * right line, so every row ends cleanly at the page edge whatever the column count.
 */
export function Cells({
  items,
  cols = 3,
  numbered = false,
  startAt = 1,
}: {
  items: Cell[];
  cols?: keyof typeof COLS;
  numbered?: boolean;
  startAt?: number;
}) {
  return (
    <div className="overflow-hidden border-t border-line">
      <ul className={`-mr-px grid ${COLS[cols]}`}>
        {items.map((item, i) => (
          <li key={item.title} className="flex flex-col border-r border-b border-line p-4 md:p-6 lg:p-10" data-reveal>
            {numbered ? (
              <span className="text-[clamp(2rem,3vw,2.75rem)] leading-none font-semibold tracking-[-0.05em] tabular-nums">
                {String(i + startAt).padStart(2, "0")}
              </span>
            ) : null}
            <h3 className={`text-xl font-semibold tracking-[-0.035em] ${numbered ? "mt-8" : ""}`}>{item.title}</h3>
            {item.text ? <p className="mt-3 text-[0.9375rem] text-soft">{item.text}</p> : null}
            {item.list?.length ? (
              <ul className="mt-5 text-[0.9375rem]">
                {item.list.map((line) => (
                  <li key={line} className="flex items-center justify-between gap-4 border-b border-line py-2.5 last:border-b-0">
                    {line}
                    <span aria-hidden="true" className="size-3 shrink-0 spark" />
                  </li>
                ))}
              </ul>
            ) : null}
            {item.href ? (
              <Link
                href={item.href}
                className="mt-auto inline-flex min-h-11 items-center gap-2 pt-6 text-[0.9375rem] font-semibold tracking-tight hover:text-sun"
              >
                {item.linkLabel ?? "Learn more"}
                <span className="sr-only">: {item.title}</span>
                <SparkIcon className="size-4" />
              </Link>
            ) : null}
          </li>
        ))}
      </ul>
    </div>
  );
}

/** A section with the reference's label-and-heading opening, then its content. */
export function Section({
  id,
  label,
  title,
  intro,
  children,
}: {
  id: string;
  label: string;
  title: ReactNode;
  intro?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section aria-labelledby={id} className="pt-24 md:pt-36">
      <div className="container-site grid gap-6 lg:grid-cols-[1fr_3fr] lg:gap-0" data-reveal>
        <p className="section-label lg:pt-3">{label}</p>
        <div>
          <h2 id={id} className="h-lg max-w-[20ch]" data-type>
            <Typed>{title}</Typed>
          </h2>
          {intro ? (
            <p className="mt-5 max-w-[48ch] text-lg text-soft type-after [--type-step:12ms]" data-type>
              <Typed>{intro}</Typed>
            </p>
          ) : null}
        </div>
      </div>
      <div className="mt-12 md:mt-16">{children}</div>
    </section>
  );
}
