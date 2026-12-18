import { FacebookIcon, InstagramIcon, TikTokIcon } from "@/components/icons";
import { SOCIAL_LINKS } from "@/lib/site";

const ICONS = { instagram: InstagramIcon, facebook: FacebookIcon, tiktok: TikTokIcon };

/** Instagram, Facebook and (once its link is set) TikTok. Each is a 44px tap target. */
export function SocialLinks({
  className = "flex",
  size = "md",
}: {
  className?: string;
  size?: "sm" | "md";
}) {
  const icon = size === "sm" ? "size-[1.125rem]" : "size-5";
  return (
    <ul className={`${className} items-center gap-1`}>
      {SOCIAL_LINKS.map(({ label, href, icon: key }) => {
        const Icon = ICONS[key];
        return (
          <li key={label}>
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex size-11 items-center justify-center rounded-full opacity-80 transition-opacity hover:opacity-100"
            >
              <Icon className={icon} />
              <span className="sr-only">Terravana on {label} (opens in a new tab)</span>
            </a>
          </li>
        );
      })}
    </ul>
  );
}
