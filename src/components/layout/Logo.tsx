import Image from "next/image";
import Link from "next/link";
import logoDark from "../../../public/brand/logo-dark.png";
import logoLight from "../../../public/brand/logo-light.png";

/** The Terravana logo from the old site, never redrawn or recoloured. "light" is for dark backgrounds. */
export function Logo({
  tone = "dark",
  className = "h-8 w-auto",
  priority = false,
}: {
  tone?: "dark" | "light";
  className?: string;
  priority?: boolean;
}) {
  return (
    <Link href="/" className="inline-flex shrink-0 items-center" aria-label="Terravana, home">
      <Image
        src={tone === "dark" ? logoDark : logoLight}
        alt=""
        className={className}
        priority={priority}
        sizes="200px"
      />
    </Link>
  );
}
