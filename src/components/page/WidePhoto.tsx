import Image, { type StaticImageData } from "next/image";

/** A wide photo inside the page margins, square-cornered like the reference. */
export function WidePhoto({
  src,
  alt,
  priority = false,
}: {
  src: StaticImageData;
  alt: string;
  priority?: boolean;
}) {
  return (
    <div className="container-site">
      <div className="aspect-[4/3] overflow-hidden sm:aspect-[16/9] lg:aspect-[21/9]">
        <Image
          src={src}
          alt={alt}
          priority={priority}
          placeholder="blur"
          sizes="(min-width: 1440px) 1360px, 100vw"
          className="size-full object-cover"
        />
      </div>
    </div>
  );
}
