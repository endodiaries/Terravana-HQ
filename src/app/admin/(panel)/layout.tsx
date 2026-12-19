import Link from "next/link";
import { Suspense, type ReactNode } from "react";
import { AdminNav } from "@/components/admin/AdminNav";
import { requireAdmin } from "@/lib/auth";
import { signOut } from "../sign-in/actions";

/** Only admins get past the Gate: signed out goes to sign in, anyone else sees page not found. */
export default function PanelLayout({ children }: { children: ReactNode }) {
  return (
    <Suspense fallback={<div className="h-dvh" aria-hidden="true" />}>
      <Gate>{children}</Gate>
    </Suspense>
  );
}

async function Gate({ children }: { children: ReactNode }) {
  const user = await requireAdmin();
  return (
    <>
      <a href="#admin-main" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:bg-sun focus:px-5 focus:py-3 focus:text-ink">
        Skip to content
      </a>
      <header className="sticky top-0 z-40 border-b border-line bg-night/95 backdrop-blur">
        <div className="mx-auto flex h-14 max-w-[90rem] items-center justify-between gap-4 px-4 md:px-6">
          <Link href="/admin" className="flex min-h-11 items-center gap-2.5 font-semibold tracking-tight">
            <span aria-hidden="true" className="size-3 border-[2.5px] border-sun" />
            Terravana <span className="font-normal text-soft">admin</span>
          </Link>
          <div className="flex items-center text-[0.9375rem]">
            <Link href="/" target="_blank" className="flex min-h-11 items-center px-3 whitespace-nowrap text-soft hover:text-white">
              <span className="sm:hidden">Website</span>
              <span className="hidden sm:inline">View website</span>
              <span className="sr-only"> (opens in a new tab)</span>&nbsp;↗
            </Link>
            <form action={signOut}>
              <button type="submit" title={user.email} className="flex min-h-11 items-center px-3 whitespace-nowrap text-soft hover:text-white">
                Sign out
              </button>
            </form>
          </div>
        </div>
      </header>
      <div className="mx-auto grid max-w-[90rem] gap-6 px-4 pt-4 pb-24 md:px-6 lg:grid-cols-[13rem_minmax(0,1fr)] lg:gap-10 lg:pt-8">
        <aside className="lg:sticky lg:top-20 lg:self-start">
          <Suspense fallback={<div className="h-12" aria-hidden="true" />}>
            <AdminNav />
          </Suspense>
        </aside>
        <div id="admin-main" tabIndex={-1} className="min-w-0 focus:outline-none">
          {children}
        </div>
      </div>
    </>
  );
}
