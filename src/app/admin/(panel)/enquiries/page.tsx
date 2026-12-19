import type { Metadata } from "next";
import Link from "next/link";
import { AdminTitle, Chip, dateTime } from "@/components/admin/ui";
import { ENQUIRY_STATUSES, enquiryCounts, listEnquiries, type EnquiryStatus } from "@/lib/admin/data";
import { serviceLabel } from "@/lib/enquiry";

export const metadata: Metadata = { title: "Enquiries" };

const TABS = [
  ["all", "All"],
  ["new", "New"],
  ["in-progress", "In progress"],
  ["closed", "Closed"],
] as const;

export default async function EnquiriesPage({ searchParams }: PageProps<"/admin/enquiries">) {
  const sp = await searchParams;
  const raw = typeof sp.status === "string" ? sp.status : "all";
  const status = (ENQUIRY_STATUSES as readonly string[]).includes(raw) ? (raw as EnquiryStatus) : "all";
  const [items, counts] = await Promise.all([listEnquiries(status), enquiryCounts()]);

  return (
    <>
      <AdminTitle intro="Every enquiry from the website's form, newest first.">Enquiries</AdminTitle>
      {sp.deleted ? (
        <p role="status" className="mb-6 border border-sun p-4 text-[0.9375rem]">
          The enquiry was deleted.
        </p>
      ) : null}

      <nav aria-label="Filter by status" className="flex flex-wrap gap-2">
        {TABS.map(([k, label]) => (
          <Link
            key={k}
            href={k === "all" ? "/admin/enquiries" : `/admin/enquiries?status=${k}`}
            aria-current={status === k ? "page" : undefined}
            className={`btn ${status === k ? "btn-white" : "btn-ghost"}`}
          >
            {label} <span className="tabular-nums opacity-70">{counts[k]}</span>
          </Link>
        ))}
      </nav>

      {items.length ? (
        <ul className="mt-8 border-t border-line">
          {items.map((e) => (
            <li key={e.id} className="border-b border-line">
              <Link href={`/admin/enquiries/${e.id}`} className="grid gap-1 py-4 hover:bg-surface sm:grid-cols-[1fr_auto] sm:px-3">
                <span className="flex flex-wrap items-center gap-3">
                  <span className="font-semibold">{e.full_name}</span>
                  <Chip status={e.status as EnquiryStatus} />
                </span>
                <span className="text-sm text-faint tabular-nums sm:text-right">{dateTime(e.created_at)}</span>
                <span className="text-soft sm:col-span-2">
                  {serviceLabel(e.service)}
                  {e.destination ? ` · ${e.destination}` : ""}
                  {e.travellers ? ` · ${e.travellers} travelling` : ""}
                </span>
                <span className="line-clamp-1 text-sm text-faint sm:col-span-2">{e.message}</span>
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-8 border-t border-line pt-6 text-soft">
          {status === "all" ? "No enquiries yet. They appear here as soon as someone sends the form." : "Nothing here right now."}
        </p>
      )}
    </>
  );
}
