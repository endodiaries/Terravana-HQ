import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon } from "@/components/icons";
import { PHOTOS } from "@/lib/photos";
import { PLAN_TRIP_HREF, START_APPLICATION_HREF, whatsappLink } from "@/lib/site";

/** Full-screen photo with one huge word, like the reference; the owner's three actions beneath. */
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

      <div className="container-site flex flex-1 flex-col items-center justify-center pt-24 pb-10 text-center">
        <h1>
          <span className="display block">Travel</span>
          <span className="mt-3 block text-[clamp(1.375rem,2.4vw,2rem)] leading-tight font-semibold tracking-[-0.045em]">
            made easy.
          </span>
        </h1>
        <p className="mt-1 max-w-[34ch] text-[clamp(1.375rem,2.4vw,2rem)] leading-tight font-semibold tracking-[-0.045em]">
          From visa advisory to curated experiences, we handle your entire journey.
        </p>

        <div className="mt-10 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row">
          <Link href={PLAN_TRIP_HREF} className="btn btn-sun w-full sm:w-auto">
            Plan Your Trip
            <ArrowRightIcon className="size-4" />
          </Link>
          <Link href={START_APPLICATION_HREF} className="btn btn-white w-full sm:w-auto">
            Start Your Application
          </Link>
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-ghost w-full backdrop-blur-sm sm:w-auto"
          >
            Speak to an Expert
          </a>
        </div>
      </div>
    </section>
  );
}
