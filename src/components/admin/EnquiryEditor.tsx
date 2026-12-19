"use client";

import { useActionState } from "react";
import { inputClass } from "@/components/admin/ui";
import type { SaveState } from "@/app/admin/(panel)/actions";

export function EnquiryEditor({
  action,
  status,
  notes,
}: {
  action: (prev: SaveState, form: FormData) => Promise<SaveState>;
  status: string;
  notes: string;
}) {
  const [state, formAction, pending] = useActionState<SaveState, FormData>(action, {});
  return (
    <form action={formAction} className="grid gap-5">
      {state.error ? (
        <p role="alert" className="border border-[#ff8a7a] p-4 text-[0.9375rem]">
          {state.error}
        </p>
      ) : null}
      <div>
        <label htmlFor="status" className="text-[0.9375rem] font-medium">
          Status
        </label>
        <select id="status" name="status" defaultValue={status} className={`${inputClass} max-w-xs`}>
          <option value="new">New</option>
          <option value="in-progress">In progress</option>
          <option value="closed">Closed</option>
        </select>
      </div>
      <div>
        <label htmlFor="admin_notes" className="text-[0.9375rem] font-medium">
          Team notes <span className="text-faint">(only the team sees these)</span>
        </label>
        <textarea id="admin_notes" name="admin_notes" rows={5} maxLength={5000} defaultValue={notes} className={`${inputClass} resize-y`} />
      </div>
      <div className="flex flex-wrap items-center gap-4">
        <button type="submit" disabled={pending} className="btn btn-sun disabled:opacity-70">
          {pending ? "Saving…" : "Save"}
        </button>
        <p role="status" className="text-sm text-soft">
          {state.ok && !pending ? "Saved." : ""}
        </p>
      </div>
    </form>
  );
}
