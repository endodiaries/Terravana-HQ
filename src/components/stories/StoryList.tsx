import Image from "next/image";
import type { Testimonial } from "@/lib/content";
import { cloudinaryUrl } from "@/lib/cloudinary";

/** Client stories as quotes divided by lines, like the reference's grids. Real stories only. */
export function StoryList({ items }: { items: Testimonial[] }) {
  return (
    <div className="overflow-hidden border-t border-line">
    <ul className="-mr-px grid md:grid-cols-2 xl:grid-cols-3">
      {items.map((t) => {
        const photo = cloudinaryUrl(t.photo_public_id, { width: 160, height: 160 });
        return (
          <li key={t.id} className="border-b border-line p-4 md:p-6 border-r lg:p-10" data-reveal>
            <figure className="flex h-full flex-col">
              <blockquote className="lead">&ldquo;{t.quote}&rdquo;</blockquote>
              <figcaption className="mt-auto flex items-center gap-4 pt-8 text-[0.9375rem]">
                {photo ? <Image src={photo} alt="" width={48} height={48} className="size-12 shrink-0 rounded-full object-cover" /> : null}
                <span>
                  <span className="block font-semibold">{t.client_name}</span>
                  <span className="block text-soft">
                    {[t.kind === "visa" ? "Visa success" : null, t.destination, t.detail].filter(Boolean).join(" · ")}
                  </span>
                </span>
              </figcaption>
            </figure>
          </li>
        );
      })}
    </ul>
    </div>
  );
}
