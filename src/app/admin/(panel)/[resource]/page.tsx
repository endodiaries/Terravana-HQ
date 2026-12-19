import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AdminTitle, Chip } from "@/components/admin/ui";
import { listRecords } from "@/lib/admin/data";
import { resourceByPath } from "@/lib/admin/resources";

export async function generateMetadata({ params }: PageProps<"/admin/[resource]">): Promise<Metadata> {
  const def = resourceByPath((await params).resource);
  return { title: def?.many ?? "Admin" };
}

const KIND_LABEL: Record<string, string> = { main: "Main service", visa: "Visa service", more: "More services", travel: "Travel story", "travel-visa": "Travel + visa", corporate: "Corporate", destinations: "Destinations", planning: "Travel planning" };

export default async function ResourceListPage({ params, searchParams }: PageProps<"/admin/[resource]">) {
  const def = resourceByPath((await params).resource);
  if (!def) notFound();
  const [rows, sp] = await Promise.all([listRecords(def), searchParams]);

  return (
    <>
      <div className="flex flex-wrap items-start justify-between gap-4">
        <AdminTitle intro={def.intro}>{def.many}</AdminTitle>
        {def.canCreate ? (
          <Link href={`/admin/${def.path}/new`} className="btn btn-sun">
            {def.key === "posts" ? "Write an article" : `Add a ${def.one.toLowerCase()}`}
          </Link>
        ) : null}
      </div>
      {sp.deleted ? (
        <p role="status" className="mb-6 border border-sun p-4 text-[0.9375rem]">
          Deleted.
        </p>
      ) : null}

      {rows.length ? (
        <ul className="border-t border-line">
          {rows.map((r) => {
            const group = (r.kind ?? r.category) as string | undefined;
            return (
              <li key={r.id} className="border-b border-line">
                <Link href={`/admin/${def.path}/${r.id}`} className="flex min-h-14 flex-wrap items-center gap-x-4 gap-y-1 py-3 hover:bg-surface sm:px-3">
                  <span className="font-semibold">{String(r[def.titleField] ?? "Untitled")}</span>
                  {def.key === "stats" ? <span className="text-soft tabular-nums">{r.value ? String(r.value) : "No figure yet"}</span> : null}
                  {group && KIND_LABEL[group] ? <span className="text-sm text-soft">{KIND_LABEL[group]}</span> : null}
                  {def.key === "testimonials" && r.kind === "visa" ? <span className="text-sm text-soft">Visa success</span> : null}
                  <span className="ml-auto">
                    <Chip status={r.published ? "live" : "hidden"} />
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      ) : (
        <div className="border-t border-line pt-6">
          <p className="text-soft">Nothing here yet.</p>
          {def.canCreate ? (
            <Link href={`/admin/${def.path}/new`} className="btn btn-ghost mt-4">
              {def.key === "posts" ? "Write the first article" : `Add the first ${def.one.toLowerCase()}`}
            </Link>
          ) : null}
        </div>
      )}
    </>
  );
}
