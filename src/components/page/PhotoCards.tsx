import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { ArrowRightIcon } from "@/components/icons";

export type PhotoCard = {
  title: string;
  text: string;
  photo?: { src: StaticImageData; alt: string };
  href?: string;
  linkLabel?: string;
};

/** Tall photo cards with the title and a line beneath, three across on laptops. */
export function PhotoCards({ items, headingLevel = "h3" }: { items: PhotoCard[]; headingLevel?: "h2" | "h3" }) {
  const Heading = headingLevel;
  return (
    <ul className="container-site grid gap-x-4 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item) => (
        <li key={item.title} className="flex flex-col" data-reveal>
          {item.photo ? (
            <div className="aspect-[4/5] overflow-hidden">
              <Image
                src={item.photo.src}
                alt={item.photo.alt}
                placeholder="blur"
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                className="size-full object-cover"
              />
            </div>
          ) : null}
          <Heading className="mt-5 text-xl font-semibold tracking-[-0.035em]">{item.title}</Heading>
          <p className="mt-2 max-w-[40ch] text-[0.9375rem] text-soft">{item.text}</p>
          {item.href ? (
            <Link
              href={item.href}
              className="mt-2 inline-flex min-h-11 items-center gap-2 text-[0.9375rem] font-semibold tracking-tight hover:text-sun"
            >
              {item.linkLabel ?? "Learn more"}
              <span className="sr-only">: {item.title}</span>
              <ArrowRightIcon className="size-4" />
            </Link>
          ) : null}
        </li>
      ))}
    </ul>
  );
}
