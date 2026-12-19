"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { inputClass } from "@/components/admin/ui";
import { cloudinaryUrl } from "@/lib/cloudinary";

const CLOUD = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME ?? "";
const PRESET = process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET ?? "";
export const uploadsReady = Boolean(CLOUD && PRESET);

type Widget = { open: () => void; destroy?: () => void };
type CloudinaryGlobal = {
  createUploadWidget: (
    opts: Record<string, unknown>,
    cb: (err: unknown, result: { event: string; info: { public_id: string } }) => void,
  ) => Widget;
};

/** Loads Cloudinary's upload window once, on first use. */
function loadWidgetScript(): Promise<CloudinaryGlobal> {
  const w = window as unknown as { cloudinary?: CloudinaryGlobal };
  if (w.cloudinary) return Promise.resolve(w.cloudinary);
  return new Promise((resolve, reject) => {
    const s = document.createElement("script");
    s.src = "https://upload-widget.cloudinary.com/latest/global/all.js";
    s.async = true;
    s.onload = () => (w.cloudinary ? resolve(w.cloudinary) : reject(new Error("Cloudinary did not load")));
    s.onerror = () => reject(new Error("Cloudinary did not load"));
    document.head.appendChild(s);
  });
}

function useUploader(multiple: boolean, onUpload: (id: string) => void) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const cb = useRef(onUpload);
  useEffect(() => {
    cb.current = onUpload;
  }, [onUpload]);
  const open = useCallback(async () => {
    setError("");
    setBusy(true);
    try {
      const c = await loadWidgetScript();
      const widget = c.createUploadWidget(
        {
          cloudName: CLOUD,
          uploadPreset: PRESET,
          folder: "terravana",
          sources: ["local", "camera", "url"],
          multiple,
          maxFiles: multiple ? 12 : 1,
          clientAllowedFormats: ["jpg", "jpeg", "png", "webp", "heic"],
          maxFileSize: 15_000_000,
        },
        (err, result) => {
          if (err) setError("The upload did not finish. Please try again.");
          else if (result?.event === "success") cb.current(result.info.public_id);
        },
      );
      widget.open();
    } catch {
      setError("The upload window could not open. Check your connection and try again.");
    } finally {
      setBusy(false);
    }
  }, [multiple]);
  return { open, busy, error };
}

function Preview({ id, size = 160 }: { id: string; size?: number }) {
  const src = cloudinaryUrl(id, { width: size * 2, height: size * 2 });
  if (!src) return <span className="grid size-full place-items-center p-2 text-center text-xs break-all text-faint">{id}</span>;
  return <Image src={src} alt="" width={size} height={size} className="size-full object-cover" />;
}

/** One photo: preview, Upload / Replace and Remove. Stores the Cloudinary public ID. */
export function PhotoField({ name, id, defaultValue, describedBy }: { name: string; id: string; defaultValue: string; describedBy?: string }) {
  const [value, setValue] = useState(defaultValue);
  const { open, busy, error } = useUploader(false, setValue);

  if (!uploadsReady) {
    return (
      <input
        id={id}
        name={name}
        defaultValue={defaultValue}
        placeholder="Photo uploads switch on once Cloudinary is set up"
        aria-describedby={describedBy}
        className={inputClass}
      />
    );
  }
  return (
    <div className="mt-2 flex flex-wrap items-center gap-4">
      <input type="hidden" name={name} value={value} />
      <div className="size-28 overflow-hidden border border-line bg-surface">{value ? <Preview id={value} /> : null}</div>
      <div className="flex flex-wrap gap-2">
        <button type="button" id={id} onClick={open} disabled={busy} aria-describedby={describedBy} className="btn btn-ghost">
          {busy ? "Opening…" : value ? "Replace photo" : "Upload photo"}
        </button>
        {value ? (
          <button type="button" onClick={() => setValue("")} className="btn text-soft hover:text-white">
            Remove
          </button>
        ) : null}
      </div>
      {error ? <p className="w-full text-sm text-[#ff8a7a]">{error}</p> : null}
    </div>
  );
}

/** Several photos in order: add, move earlier, remove. */
export function PhotosField({ name, id, defaultValue, describedBy, max = 12 }: { name: string; id: string; defaultValue: string[]; describedBy?: string; max?: number }) {
  const [ids, setIds] = useState(defaultValue);
  const add = useCallback((pid: string) => setIds((cur) => (cur.includes(pid) || cur.length >= max ? cur : [...cur, pid])), [max]);
  const { open, busy, error } = useUploader(true, add);

  if (!uploadsReady) {
    return (
      <textarea
        id={id}
        name={`${name}__lines`}
        defaultValue={defaultValue.join("\n")}
        rows={3}
        placeholder="Photo uploads switch on once Cloudinary is set up"
        aria-describedby={describedBy}
        className={inputClass}
      />
    );
  }
  const move = (i: number) => setIds((cur) => (i === 0 ? cur : [...cur.slice(0, i - 1), cur[i], cur[i - 1], ...cur.slice(i + 1)]));
  return (
    <div className="mt-2">
      {ids.map((pid) => (
        <input key={pid} type="hidden" name={name} value={pid} />
      ))}
      {ids.length ? (
        <ul className="mb-4 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-6">
          {ids.map((pid, i) => (
            <li key={pid} className="border border-line">
              <div className="aspect-square overflow-hidden bg-surface">
                <Preview id={pid} size={120} />
              </div>
              <div className="flex">
                <button type="button" onClick={() => move(i)} disabled={i === 0} className="min-h-11 flex-1 text-sm text-soft hover:text-white disabled:opacity-40" aria-label={`Move photo ${i + 1} earlier`}>
                  ← Earlier
                </button>
                <button type="button" onClick={() => setIds((cur) => cur.filter((x) => x !== pid))} className="min-h-11 flex-1 border-l border-line text-sm text-soft hover:text-white" aria-label={`Remove photo ${i + 1}`}>
                  Remove
                </button>
              </div>
            </li>
          ))}
        </ul>
      ) : null}
      <button type="button" id={id} onClick={open} disabled={busy || ids.length >= max} aria-describedby={describedBy} className="btn btn-ghost">
        {busy ? "Opening…" : ids.length >= max ? `${max} photos is the most` : "Add photos"}
      </button>
      {error ? <p className="mt-2 text-sm text-[#ff8a7a]">{error}</p> : null}
    </div>
  );
}
