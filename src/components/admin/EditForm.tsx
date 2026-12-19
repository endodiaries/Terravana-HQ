"use client";

import { useActionState, useEffect, useRef } from "react";
import { PhotoField, PhotosField } from "@/components/admin/PhotoFields";
import { inputClass } from "@/components/admin/ui";
import type { FieldDef } from "@/lib/admin/resources";
import type { SaveState } from "@/app/admin/(panel)/actions";

type Action = (prev: SaveState, form: FormData) => Promise<SaveState>;

/** The edit form for any content type, drawn from its field list. */
export function EditForm({
  fields,
  values,
  action,
  submitLabel = "Save changes",
  savedOnArrival = false,
}: {
  fields: FieldDef[];
  values: Record<string, unknown>;
  action: Action;
  submitLabel?: string;
  savedOnArrival?: boolean;
}) {
  const [state, formAction, pending] = useActionState<SaveState, FormData>(action, savedOnArrival ? { ok: true } : {});
  const errors = state.errors ?? {};
  const summary = useRef<HTMLDivElement>(null);
  const errorCount = Object.keys(errors).length;

  useEffect(() => {
    if (state.error || errorCount) summary.current?.focus();
  }, [state, errorCount]);

  return (
    <form action={formAction} noValidate className="grid max-w-3xl gap-7">
      {state.error || errorCount ? (
        <div ref={summary} tabIndex={-1} role="alert" className="border border-[#ff8a7a] p-4 text-[0.9375rem] focus:outline-none">
          {state.error ?? `Please check ${errorCount === 1 ? "the field marked below" : `the ${errorCount} fields marked below`}.`}
        </div>
      ) : null}

      {fields.map((f) => {
        const id = `f-${f.name}`;
        const error = errors[f.name];
        const describedBy = [f.hint ? `${id}-hint` : "", error ? `${id}-error` : ""].filter(Boolean).join(" ") || undefined;
        const v = values[f.name];
        const common = { id, name: f.name, "aria-describedby": describedBy, "aria-invalid": error ? true : undefined } as const;

        if (f.type === "checkbox") {
          return (
            <div key={f.name}>
              <label className="flex min-h-11 cursor-pointer items-center gap-3 text-[0.9375rem] font-medium">
                <input type="checkbox" {...common} defaultChecked={Boolean(v)} className="size-5 accent-[#fece00]" />
                {f.label}
              </label>
              {f.hint ? <p id={`${id}-hint`} className="ml-8 text-sm text-faint">{f.hint}</p> : null}
              {error ? <p id={`${id}-error`} className="mt-1 ml-8 text-sm text-[#ff8a7a]">{error}</p> : null}
            </div>
          );
        }

        let control;
        switch (f.type) {
          case "textarea":
          case "longtext":
            control = <textarea {...common} rows={f.type === "longtext" ? 22 : 4} maxLength={f.max} defaultValue={String(v ?? "")} className={`${inputClass} resize-y ${f.type === "longtext" ? "font-mono text-[0.9375rem] leading-relaxed" : ""}`} />;
            break;
          case "lines":
            control = <textarea {...common} rows={Math.max(4, ((v as string[]) ?? []).length + 1)} defaultValue={((v as string[]) ?? []).join("\n")} className={`${inputClass} resize-y`} />;
            break;
          case "number":
            control = <input {...common} type="text" inputMode="numeric" defaultValue={v == null ? "" : String(v)} className={`${inputClass} max-w-xs tabular-nums`} />;
            break;
          case "select":
            control = (
              <select {...common} defaultValue={String(v ?? "")} className={`${inputClass} max-w-sm`}>
                <option value="" disabled>
                  Choose…
                </option>
                {f.options?.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
            );
            break;
          case "photo":
            control = <PhotoField id={id} name={f.name} defaultValue={String(v ?? "")} describedBy={describedBy} />;
            break;
          case "photos":
            control = <PhotosField id={id} name={f.name} defaultValue={(v as string[]) ?? []} describedBy={describedBy} max={f.max} />;
            break;
          default:
            control = <input {...common} type="text" maxLength={f.max} defaultValue={String(v ?? "")} spellCheck={f.type !== "slug"} className={inputClass} />;
        }

        return (
          <div key={f.name}>
            <label htmlFor={id} className="text-[0.9375rem] font-medium">
              {f.label}
              {f.required ? null : <span className="text-faint"> (optional)</span>}
            </label>
            {f.hint ? <p id={`${id}-hint`} className="mt-1 max-w-[70ch] text-sm text-faint">{f.hint}</p> : null}
            {control}
            {error ? <p id={`${id}-error`} className="mt-2 text-sm text-[#ff8a7a]">{error}</p> : null}
          </div>
        );
      })}

      <div className="sticky bottom-0 -mx-4 flex flex-wrap items-center gap-4 border-t border-line bg-night/95 px-4 py-4 backdrop-blur">
        <button type="submit" disabled={pending} className="btn btn-sun disabled:opacity-70">
          {pending ? "Saving…" : submitLabel}
        </button>
        <p role="status" className="text-sm text-soft">
          {state.ok && !pending ? "Saved. The website shows the change now." : ""}
        </p>
      </div>
    </form>
  );
}
