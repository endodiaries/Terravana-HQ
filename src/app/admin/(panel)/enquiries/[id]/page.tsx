import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { DeleteButton } from "@/components/admin/DeleteButton";
import { EnquiryEditor } from "@/components/admin/EnquiryEditor";
import { AdminTitle, Chip, dateTime } from "@/components/admin/ui";
import { getEnquiry, type EnquiryStatus } from "@/lib/admin/data";
import { serviceLabel } from "@/lib/enquiry";
import { deleteEnquiry, updateEnquiry } from "../../actions";

export const metadata: Metadata = { title: "Enquiry" };

export default async function EnquiryPage({ params }: PageProps<"/admin/enquiries/[id]">) {
  const { id } = await params;
  const e = await getEnquiry(id);
  if (!e) notFound();

  const first = e.full_name.split(/\s+/)[0];
  const wa = (e.phone ?? "").replace(/\D/g, "");
  const subject = encodeURIComponent(`Your Terravana enquiry: ${serviceLabel(e.service)}`);
  const rows: [string, string | null][] = [
    ["Email", e.email],
    ["Phone / WhatsApp", e.phone],
    ["Service", serviceLabel(e.service)],
    ["Destination", e.destination],
    ["Travel dates", e.travel_dates],
    ["Travellers", e.travellers ? String(e.travellers) : null],
    ["Sent from", e.source_path],
    ["Received", dateTime(e.created_at)],
  ];

  return (
    <>
      <Link href="/admin/enquiries" className="inline-flex min-h-11 items-center text-[0.9375rem] text-soft hover:text-white">
        ← All enquiries
      </Link>
      <div className="mt-4 flex flex-wrap items-center gap-4">
        <AdminTitle>{e.full_name}</AdminTitle>
        <div className="mb-8">
          <Chip status={e.status as EnquiryStatus} />
        </div>
      </div>

      <div className="grid gap-10 xl:grid-cols-[3fr_2fr]">
        <div>
          <h2 className="text-sm text-faint">Message</h2>
          <p className="mt-2 text-lg whitespace-pre-wrap">{e.message}</p>

          <dl className="mt-8 border-t border-line">
            {rows.map(([k, v]) => (
              <div key={k} className="grid grid-cols-[9rem_1fr] gap-4 border-b border-line py-3 text-[0.9375rem]">
                <dt className="text-soft">{k}</dt>
                <dd className="break-words">{v || <span className="text-faint">Not given</span>}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-8 flex flex-wrap gap-3">
            <a href={`mailto:${e.email}?subject=${subject}`} className="btn btn-sun">
              Reply by email
            </a>
            {wa.length >= 7 ? (
              <a
                href={`https://wa.me/${wa}?text=${encodeURIComponent(`Hello ${first}, this is Terravana, about your enquiry.`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost"
              >
                Reply on WhatsApp<span className="sr-only"> (opens in a new tab)</span>
              </a>
            ) : null}
          </div>
        </div>

        <div className="grid content-start gap-10">
          <section aria-labelledby="progress" className="border border-line p-5 md:p-6">
            <h2 id="progress" className="mb-4 text-xl font-semibold tracking-tight">
              Progress
            </h2>
            <EnquiryEditor action={updateEnquiry.bind(null, e.id)} status={e.status} notes={e.admin_notes} />
          </section>
          <DeleteButton action={deleteEnquiry.bind(null, e.id)} what="enquiry" />
        </div>
      </div>
    </>
  );
}
