import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: { default: "Admin", template: "%s | Terravana admin" },
  robots: { index: false, follow: false },
};

/** Everything under /admin: the site's own header and footer are hidden (see .admin-shell). */
export default function AdminShell({ children }: { children: ReactNode }) {
  return <div className="admin-shell min-h-dvh">{children}</div>;
}
