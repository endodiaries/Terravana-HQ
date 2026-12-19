import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon } from "@/components/icons";
import { HERO_FOREGROUND, PHOTOS } from "@/lib/photos";
import { PLAN_TRIP_HREF } from "@/lib/site";

/** Full-screen photo with one huge word, like the reference; the write-up and one action beneath (owner, 19 Dec 2026). */
export function Hero() {
  return (
    <section className="relative isolate flex min-h-svh flex-col overflow-hidden">
      <Image
        src={PHOTOS.hero}
        alt=""
        priority
        fill
        sizes="100vw"
        placeholder="blur"
        className="hero-photo -z-20 object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-black/35 via-black/15 to-black/55" />

      <div className="container-site flex flex-1 flex-col items-center justify-end pt-28 pb-[16svh] text-center">
        <h1>
          <span className="display block">Travel</span>
          <span className="relative z-10 mx-auto mt-4 block max-w-[42ch] text-[clamp(1.125rem,1.9vw,1.75rem)] leading-[1.18] font-semibold tracking-[-0.05em] text-balance">
            made easy. From visa advisory to curated experiences, we handle your entire journey.
          </span>
        </h1>

        {/* The two giraffes on the right, cut from the same photo, walk in front of the word (like the reference's hill). */}
        <Image
          src={HERO_FOREGROUND}
          alt=""
          priority
          fill
          sizes="100vw"
          className="hero-photo hero-foreground pointer-events-none object-cover"
        />

        <div className="relative z-10 mt-8 flex w-full justify-center sm:w-auto">
          <Link href={PLAN_TRIP_HREF} className="btn btn-sun w-full sm:w-auto">
            Plan Your Trip
            <ArrowRightIcon className="size-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
