import Image from "next/image";
import Link from "next/link";
import { SparkIcon } from "@/components/icons";
import type { Package } from "@/lib/content";
import { formatStartingPrice } from "@/lib/format";
import { PHOTOS } from "@/lib/photos";
import { Typed } from "@/components/motion/Typed";

/** A full-width photo band, like the reference's "Combine": the visa + travel combos in numbered cells. */
export function PackagesBand({ packages }: { packages: Package[] }) {
  return (
    <section aria-labelledby="combine" className="relative isolate mt-24 overflow-hidden md:mt-36">
      <Image src={PHOTOS.band} alt="" fill sizes="100vw" placeholder="blur" className="-z-20 object-cover" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-black/45 via-black/25 to-black/75" />

      <div className="container-site pt-20 md:pt-28" data-reveal>
        <h2 id="combine" className="h-xl" data-type>
          <Typed>Travel + Visa</Typed>
        </h2>
        <ul className="mt-6 text-[clamp(2.25rem,4.6vw,4rem)] leading-[1.02] font-semibold tracking-[-0.05em]">
          {["Visa", "Flight", "Hotel"].map((w) => (
            <li key={w}>
              <span className="text-white/50">+</span>
              {w}
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-20 grid border-t border-white/20 md:mt-40 md:grid-cols-2 xl:grid-cols-4">
        <div className="border-b border-white/20 p-4 md:p-6 lg:p-10 xl:border-b-0" data-reveal>
          <p className="lead max-w-[24ch] [--type-start:300ms] [--type-step:14ms]" data-type>
            <Typed>Combine visa services with complete travel planning for a seamless experience.</Typed>
          </p>
          <Link href="/packages" className="mt-6 inline-flex min-h-11 items-center gap-2 font-semibold tracking-tight hover:text-sun">
            View all packages
            <SparkIcon className="size-4" />
          </Link>
        </div>
        {packages.map((p, i) => (
          <div key={p.id} className="flex flex-col border-b border-white/20 p-4 md:p-6 md:odd:border-l lg:p-10 xl:border-b-0 xl:border-l" data-reveal>
            <p className="text-[clamp(2.25rem,3.6vw,3.25rem)] leading-none font-semibold tracking-[-0.05em] tabular-nums">
              0{i + 1}
            </p>
            <h3 className="mt-6 text-lg font-semibold tracking-tight">{p.name}</h3>
            <p className="mt-2 text-[0.9375rem] text-white/75">{p.summary}</p>
            <p className="mt-auto flex items-center justify-between gap-4 pt-6 text-[0.9375rem]">
              <span className="text-white/75">{formatStartingPrice(p.starting_price_usd)}</span>
              <Link
                href={`/contact?service=package&package=${encodeURIComponent(p.name)}`}
                className="inline-flex min-h-11 items-center gap-2 font-semibold tracking-tight hover:text-sun"
              >
                Request a quote
                <span className="sr-only"> for {p.name}</span>
                <SparkIcon className="size-4" />
              </Link>
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
