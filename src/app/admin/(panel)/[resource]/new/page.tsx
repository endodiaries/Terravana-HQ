import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { EditForm } from "@/components/admin/EditForm";
import { AdminTitle } from "@/components/admin/ui";
import { resourceByPath } from "@/lib/admin/resources";
import { requireAdmin } from "@/lib/auth";
import { createRecord } from "../../actions";

export async function generateMetadata({ params }: PageProps<"/admin/[resource]/new">): Promise<Metadata> {
  const def = resourceByPath((await params).resource);
  return { title: def ? `New ${def.one.toLowerCase()}` : "Admin" };
}

/** Sensible starting values: hidden until the owner ticks "Show on the website". */
const STARTING: Record<string, unknown> = { published: false, kind: "travel", category: "destinations", position: 0 };

export default async function NewRecordPage({ params }: PageProps<"/admin/[resource]/new">) {
  await requireAdmin();
  const def = resourceByPath((await params).resource);
  if (!def || !def.canCreate) notFound();

  return (
    <>
      <Link href={`/admin/${def.path}`} className="inline-flex min-h-11 items-center text-[0.9375rem] text-soft hover:text-white">
        ← {def.many}
      </Link>
      <div className="mt-4">
        <AdminTitle intro="It stays hidden until you tick “Show on the website”.">{def.key === "posts" ? "New article" : `New ${def.one.toLowerCase()}`}</AdminTitle>
      </div>
      <EditForm fields={def.fields} values={STARTING} action={createRecord.bind(null, def.key)} submitLabel={def.key === "posts" ? "Save article" : "Save"} />
    </>
  );
}
