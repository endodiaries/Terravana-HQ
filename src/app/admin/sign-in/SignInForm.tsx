"use client";

import { useSearchParams } from "next/navigation";
import { useActionState, useState } from "react";
import { inputClass } from "@/components/admin/ui";
import { sendReset, signIn, type AuthState } from "./actions";

export function SignInForm() {
  const params = useSearchParams();
  const [state, action, pending] = useActionState<AuthState, FormData>(signIn, {});
  const [reset, resetAction, resetting] = useActionState<AuthState, FormData>(sendReset, {});
  const [show, setShow] = useState(false);
  const linkError = params.get("error") === "link";
  const message = state.error ?? reset.error ?? reset.notice ?? (linkError ? "That link has expired or was already used. Ask for a new one below." : "");
  const isError = Boolean(state.error ?? reset.error ?? linkError) && !reset.notice;

  return (
    <form action={action} className="grid gap-5">
      <input type="hidden" name="next" value={params.get("next") ?? "/admin"} />
      {message ? (
        <p role={isError ? "alert" : "status"} className={`border p-4 text-[0.9375rem] ${isError ? "border-[#ff8a7a]" : "border-sun"}`}>
          {message}
        </p>
      ) : null}
      <div>
        <label htmlFor="email" className="text-[0.9375rem] font-medium">
          Email
        </label>
        <input id="email" name="email" type="email" autoComplete="username" spellCheck={false} defaultValue={state.email ?? reset.email} required className={inputClass} />
      </div>
      <div>
        <label htmlFor="password" className="text-[0.9375rem] font-medium">
          Password
        </label>
        <div className="relative">
          <input id="password" name="password" type={show ? "text" : "password"} autoComplete="current-password" className={`${inputClass} pr-24`} />
          <button
            type="button"
            onClick={() => setShow((s) => !s)}
            aria-pressed={show}
            className="absolute top-2 right-1 flex min-h-11 items-center px-3 text-sm text-soft hover:text-white"
          >
            {show ? "Hide" : "Show"}
          </button>
        </div>
      </div>
      <button type="submit" disabled={pending} className="btn btn-sun mt-2 disabled:opacity-70">
        {pending ? "Signing in…" : "Sign in"}
      </button>
      <button type="submit" formAction={resetAction} formNoValidate disabled={resetting} className="justify-self-start text-sm text-soft underline underline-offset-4 hover:text-white min-h-11">
        {resetting ? "Sending…" : "Forgotten your password? Reset it"}
      </button>
    </form>
  );
}
