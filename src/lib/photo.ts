import type { StaticImageData } from "next/image";
import { cloudinaryUrl } from "@/lib/cloudinary";
import { DESTINATION_PHOTOS, EXPERIENCE_PHOTOS } from "@/lib/photos";

/** A photo from the admin (Cloudinary) or one of the placeholder photos. */
export type Photo = { src: StaticImageData | string; alt: string };

/** Props for next/image: placeholder photos blur in; uploaded ones are given their size. */
export function imgProps(p: Photo, width: number, height: number) {
  return typeof p.src === "string"
    ? { src: p.src, alt: p.alt, width, height }
    : { src: p.src, alt: p.alt, placeholder: "blur" as const };
}

export function destinationPhoto(d: { slug: string; name: string; image_public_id: string | null }, width = 1600, height = 1200): Photo | undefined {
  const uploaded = cloudinaryUrl(d.image_public_id, { width, height });
  return uploaded ? { src: uploaded, alt: `Travel in ${d.name} with Terravana` } : DESTINATION_PHOTOS[d.slug];
}

export function experiencePhoto(e: { slug: string; name: string; image_public_id: string | null }, width = 1000, height = 1250): Photo | undefined {
  const uploaded = cloudinaryUrl(e.image_public_id, { width, height });
  return uploaded ? { src: uploaded, alt: e.name } : EXPERIENCE_PHOTOS[e.slug];
}
