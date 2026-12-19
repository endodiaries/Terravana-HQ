"use client";

import { useActionState } from "react";
import { inputClass } from "@/components/admin/ui";
import { setNewPassword, type AuthState } from "../sign-in/actions";

export function NewPasswordForm() {
  const [state, action, pending] = useActionState<AuthState, FormData>(setNewPassword, {});
  return (
    <form action={action} className="grid gap-5">
      {state.error ? (
        <p role="alert" className="border border-[#ff8a7a] p-4 text-[0.9375rem]">
          {state.error}
        </p>
      ) : null}
      <div>
        <label htmlFor="password" className="text-[0.9375rem] font-medium">
          New password
        </label>
        <p id="password-hint" className="mt-1 text-sm text-faint">
          At least 10 characters.
        </p>
        <input id="password" name="password" type="password" autoComplete="new-password" minLength={10} required aria-describedby="password-hint" className={inputClass} />
      </div>
      <button type="submit" disabled={pending} className="btn btn-sun disabled:opacity-70">
        {pending ? "Saving…" : "Save password"}
      </button>
    </form>
  );
}
