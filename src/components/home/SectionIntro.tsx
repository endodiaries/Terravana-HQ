import type { ReactNode } from "react";
import { Typed } from "@/components/motion/Typed";

/** The reference's section opening: a small label on the left, a big heading from a quarter across. */
export function SectionIntro({
  label,
  title,
  children,
  id,
}: {
  label: string;
  title: ReactNode;
  children?: ReactNode;
  id?: string;
}) {
  return (
    <div className="container-site grid gap-6 lg:grid-cols-[1fr_3fr] lg:gap-0" data-reveal>
      <p className="section-label lg:pt-3">{label}</p>
      <div>
        <h2 id={id} className="h-xl max-w-[18ch]" data-type>
          <Typed>{title}</Typed>
        </h2>
        {children}
      </div>
    </div>
  );
}
