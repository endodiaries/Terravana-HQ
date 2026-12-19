import type { ReactNode } from "react";
import { Breadcrumbs, type Crumb } from "@/components/page/Breadcrumbs";
import { Typed } from "@/components/motion/Typed";

/**
 * The opening of an inner page, in the reference's layout: breadcrumbs, then a small label on the
 * left and the page's one big heading from a quarter across, with its intro and actions beneath.
 */
export function PageIntro({
  crumbs,
  label,
  title,
  intro,
  children,
}: {
  crumbs: Crumb[];
  label: string;
  title: ReactNode;
  intro?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <header className="container-site page-top pb-16 md:pb-24">
      <Breadcrumbs items={crumbs} />
      <div className="mt-10 grid gap-6 md:mt-16 lg:grid-cols-[1fr_3fr] lg:gap-0">
        <p className="section-label lg:pt-4">{label}</p>
        <div>
          <h1 className="h-xl max-w-[18ch]">{title}</h1>
          {intro ? (
            <p className="lead mt-6 max-w-[44ch] text-soft [--type-start:300ms] [--type-step:12ms]" data-type>
              <Typed>{intro}</Typed>
            </p>
          ) : null}
          {children ? <div className="mt-10 flex flex-wrap gap-3">{children}</div> : null}
        </div>
      </div>
    </header>
  );
}
