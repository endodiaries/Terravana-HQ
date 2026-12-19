import type { Metadata } from "next";
import Link from "next/link";
import { AdminTitle, dateTime } from "@/components/admin/ui";
import { enquiryCounts, listEnquiries, setupStatus } from "@/lib/admin/data";
import { serviceLabel } from "@/lib/enquiry";

export const metadata: Metadata = { title: "Overview" };

const SETUP = [
  { key: "enquiries", label: "Enquiries are saved", fix: "Add SUPABASE_SERVICE_ROLE_KEY to the website's settings." },
  { key: "email", label: "Enquiry emails are sent", fix: "Add RESEND_API_KEY and EMAIL_FROM, and verify terravanahq.com in Resend." },
  { key: "photos", label: "Photo uploads work", fix: "Add the Cloudinary cloud name and upload preset." },
  { key: "tiktok", label: "TikTok link shows", fix: "Add NEXT_PUBLIC_TIKTOK_URL." },
] as const;

export default async function OverviewPage() {
  const [counts, latest] = await Promise.all([enquiryCounts(), listEnquiries("new")]);
  const setup = setupStatus();
  const todo = SETUP.filter((s) => !setup[s.key]);

  return (
    <>
      <AdminTitle intro="New enquiries first, then everything on the website you can change.">Overview</AdminTitle>

      <section aria-labelledby="counts">
        <h2 id="counts" className="sr-only">
          Enquiries
        </h2>
        <ul className="grid grid-cols-2 border-t border-l border-line md:grid-cols-4">
          {(
            [
              ["new", "New"],
              ["in-progress", "In progress"],
              ["closed", "Closed"],
              ["all", "All"],
            ] as const
          ).map(([k, label]) => (
            <li key={k} className="border-r border-b border-line">
              <Link href={`/admin/enquiries${k === "all" ? "" : `?status=${k}`}`} className="block p-5 hover:bg-surface">
                <span className="block text-[2.5rem] leading-none font-semibold tracking-[-0.05em] tabular-nums">{counts[k]}</span>
                <span className="mt-2 block text-soft">{label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="latest" className="mt-12">
        <div className="flex items-end justify-between gap-4">
          <h2 id="latest" className="text-xl font-semibold tracking-tight">
            New enquiries
          </h2>
          <Link href="/admin/enquiries" className="flex min-h-11 items-center gap-2 text-[0.9375rem] text-soft hover:text-white">
            All enquiries
            <span aria-hidden="true" className="size-3 spark" />
          </Link>
        </div>
        {latest.length ? (
          <ul className="mt-4 border-t border-line">
            {latest.slice(0, 8).map((e) => (
              <li key={e.id} className="border-b border-line">
                <Link href={`/admin/enquiries/${e.id}`} className="flex flex-wrap items-center gap-x-4 gap-y-1 py-4 hover:bg-surface sm:px-3">
                  <span className="font-semibold">{e.full_name}</span>
                  <span className="text-soft">{serviceLabel(e.service)}{e.destination ? ` · ${e.destination}` : ""}</span>
                  <span className="ml-auto text-sm text-faint tabular-nums">{dateTime(e.created_at)}</span>
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-4 border-t border-line pt-4 text-soft">No new enquiries. You are up to date.</p>
        )}
      </section>

      {todo.length ? (
        <section aria-labelledby="setup" className="mt-12 border border-line p-5 md:p-6">
          <h2 id="setup" className="text-xl font-semibold tracking-tight">
            Still to set up
          </h2>
          <ul className="mt-4 grid gap-3">
            {todo.map((s) => (
              <li key={s.key} className="flex gap-3">
                <span aria-hidden="true" className="mt-1.5 size-3 shrink-0 spark" />
                <span>
                  <span className="font-medium">{s.label}:</span> <span className="text-soft">{s.fix}</span>
                </span>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <section aria-labelledby="content" className="mt-12">
        <h2 id="content" className="text-xl font-semibold tracking-tight">
          The website
        </h2>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {[
            ["/admin/destinations", "Destinations", "Prices, highlights and photos"],
            ["/admin/stories/new", "Add a client story", "Travel or visa success"],
            ["/admin/journal/new", "Write an article", "For the Journal"],
            ["/admin/figures", "Figures", "The numbers on the homepage"],
          ].map(([href, title, text]) => (
            <li key={href}>
              <Link href={href} className="block h-full border border-line p-5 hover:border-sun">
                <span className="block font-semibold">{title}</span>
                <span className="mt-1 block text-sm text-soft">{text}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
