import { Suspense } from "react";
import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { Analytics } from "@/components/analytics/Analytics";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { ScrollEffects } from "@/components/motion/ScrollEffects";
import { SITE } from "@/lib/site";
import "./globals.css";

/** Inter, as in the reference (owner, 19 Dec 2026). */
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://terravanahq.com"),
  title: {
    default: `${SITE.name} | ${SITE.tagline}`,
    template: `%s | ${SITE.name}`,
  },
  description: SITE.description,
  openGraph: {
    type: "website",
    siteName: SITE.name,
    locale: "en_GB",
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0a",
  colorScheme: "dark",
};

/** Marks that JavaScript runs, so fade-ins only hide content when they can also show it. */
const JS_FLAG = "document.documentElement.classList.add('js')";

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={inter.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: JS_FLAG }} />
      </head>
      <body className="flex min-h-dvh flex-col">
        <a
          href="#main"
          className="shop-chrome sr-only z-50 rounded-full bg-sun px-5 py-3 font-semibold text-ink focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          Skip to content
        </a>
        <div className="shop-chrome">
          {/* The header reads the address; on pages whose address is only known on request (the admin) it streams in. */}
          <Suspense fallback={null}>
            <SiteHeader />
          </Suspense>
        </div>
        <main id="main" className="flex-1">
          {children}
        </main>
        <div className="shop-chrome">
          <SiteFooter />
          <aside aria-label="Chat on WhatsApp">
            <WhatsAppButton />
          </aside>
        </div>
        <Suspense fallback={null}>
          <ScrollEffects />
          <Analytics />
        </Suspense>
      </body>
    </html>
  );
}
