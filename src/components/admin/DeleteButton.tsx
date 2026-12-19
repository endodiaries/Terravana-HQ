"use client";

import { useState, useTransition } from "react";

/** Two steps, so nothing is deleted by one slip of the finger. */
export function DeleteButton({ action, what }: { action: () => Promise<void>; what: string }) {
  const [asking, setAsking] = useState(false);
  const [pending, start] = useTransition();
  if (!asking) {
    return (
      <button type="button" onClick={() => setAsking(true)} className="btn border border-[#ff8a7a]/60 text-[#ff8a7a] hover:bg-[#ff8a7a] hover:text-ink">
        Delete {what}
      </button>
    );
  }
  return (
    <div role="group" aria-label={`Delete ${what}?`} className="flex flex-wrap items-center gap-3 border border-[#ff8a7a]/60 p-4">
      <p className="w-full text-[0.9375rem] sm:w-auto">Delete this {what} for good? This cannot be undone.</p>
      <button type="button" disabled={pending} onClick={() => start(() => action())} className="btn bg-[#ff8a7a] text-ink disabled:opacity-70">
        {pending ? "Deleting…" : "Yes, delete"}
      </button>
      <button type="button" autoFocus onClick={() => setAsking(false)} className="btn btn-ghost">
        Keep it
      </button>
    </div>
  );
}
