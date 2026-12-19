import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { DeleteButton } from "@/components/admin/DeleteButton";
import { EditForm } from "@/components/admin/EditForm";
import { AdminTitle, Chip } from "@/components/admin/ui";
import { getRecord } from "@/lib/admin/data";
import { resourceByPath } from "@/lib/admin/resources";
import { deleteRecord, saveRecord } from "../../actions";

export async function generateMetadata({ params }: PageProps<"/admin/[resource]/[id]">): Promise<Metadata> {
  const def = resourceByPath((await params).resource);
  return { title: def ? `Edit ${def.one.toLowerCase()}` : "Admin" };
}

export default async function EditRecordPage({ params, searchParams }: PageProps<"/admin/[resource]/[id]">) {
  const { resource, id } = await params;
  const def = resourceByPath(resource);
  if (!def) notFound();
  const [row, sp] = await Promise.all([getRecord(def, id), searchParams]);
  if (!row) notFound();
  const live = def.publicPath?.(row);

  return (
    <>
      <Link href={`/admin/${def.path}`} className="inline-flex min-h-11 items-center text-[0.9375rem] text-soft hover:text-white">
        ← {def.many}
      </Link>
      <div className="mt-4 flex flex-wrap items-center gap-x-4">
        <AdminTitle>{String(row[def.titleField] ?? def.one)}</AdminTitle>
        <div className="mb-8 flex items-center gap-4">
          <Chip status={row.published ? "live" : "hidden"} />
          {live && row.published ? (
            <Link href={live} target="_blank" className="flex min-h-11 items-center text-[0.9375rem] text-soft hover:text-white">
              View on the website<span className="sr-only"> (opens in a new tab)</span> ↗
            </Link>
          ) : null}
        </div>
      </div>

      <EditForm fields={def.fields} values={row} action={saveRecord.bind(null, def.key, row.id)} savedOnArrival={sp.saved === "1"} />

      {def.canCreate ? (
        <div className="mt-16 max-w-3xl border-t border-line pt-8">
          <DeleteButton action={deleteRecord.bind(null, def.key, row.id)} what={def.one.toLowerCase()} />
        </div>
      ) : null}
    </>
  );
}
