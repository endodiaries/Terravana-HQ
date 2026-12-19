"use client";

import { useSearchParams } from "next/navigation";
import { useActionState, useEffect, useRef, type ReactNode } from "react";
import { ArrowRightIcon } from "@/components/icons";
import { LIMITS, SERVICE_OPTIONS, prefillFrom, type EnquiryField, type EnquiryValues } from "@/lib/enquiry";
import { sendEnquiry, type EnquiryState } from "./actions";

const fieldClass =
  "mt-2 block w-full min-h-12 border border-line bg-surface px-4 py-3 text-base text-white placeholder:text-faint transition-colors hover:border-white/30 focus:border-sun focus:outline-none aria-invalid:border-[#ff8a7a]";

function Field({
  id,
  label,
  required,
  hint,
  error,
  children,
}: {
  id: EnquiryField;
  label: string;
  required?: boolean;
  hint?: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="text-[0.9375rem] font-medium">
        {label}
        {required ? <span className="text-soft"> (required)</span> : <span className="text-faint"> (optional)</span>}
      </label>
      {hint ? (
        <p id={`${id}-hint`} className="mt-1 text-sm text-faint">
          {hint}
        </p>
      ) : null}
      {children}
      {error ? (
        <p id={`${id}-error`} className="mt-2 text-sm text-[#ff8a7a]">
          {error}
        </p>
      ) : null}
    </div>
  );
}

/** The form itself. `prefill` comes from the button that linked here. */
export function EnquiryForm({ prefill = {} }: { prefill?: Partial<EnquiryValues> }) {
  const [state, action, pending] = useActionState<EnquiryState, FormData>(sendEnquiry, {});
  const started = useRef<HTMLInputElement>(null);
  const source = useRef<HTMLInputElement>(null);
  const summary = useRef<HTMLDivElement>(null);

  // Set once the form is on screen, and again after each try (React resets the form then).
  const firstLoad = useRef(0);
  useEffect(() => {
    if (!firstLoad.current) firstLoad.current = Date.now();
    if (started.current) started.current.value = String(firstLoad.current);
    if (source.current) {
      const ref = document.referrer ? new URL(document.referrer) : null;
      source.current.value = ref && ref.origin === location.origin ? ref.pathname : "/contact";
    }
  }, [state]);

  const errors = state.errors ?? {};
  const errorIds = Object.keys(errors) as EnquiryField[];

  // After a failed send, move to the summary so screen readers hear what to fix.
  useEffect(() => {
    if (state.error || errorIds.length) summary.current?.focus();
  }, [state, errorIds.length]);

  const v = { ...prefill, ...state.values };
  const describe = (id: EnquiryField, hint = false) =>
    [hint ? `${id}-hint` : "", errors[id] ? `${id}-error` : ""].filter(Boolean).join(" ") || undefined;

  return (
    <form action={action} noValidate className="grid gap-6" aria-describedby="required-note">
      <p id="required-note" className="text-sm text-soft">
        Fields marked required must be filled in.
      </p>

      {state.error || errorIds.length ? (
        <div ref={summary} id="form-alert" tabIndex={-1} role="alert" className="border border-[#ff8a7a] p-4 text-[0.9375rem] focus:outline-none">
          {state.error ? (
            <p>{state.error}</p>
          ) : (
            <>
              <p className="font-semibold">Please check {errorIds.length === 1 ? "one thing" : `${errorIds.length} things`}:</p>
              <ul className="mt-2 grid gap-1">
                {errorIds.map((id) => (
                  <li key={id}>
                    <a href={`#${id}`} className="link">
                      {errors[id]}
                    </a>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      ) : null}

      {/* Spam checks: people never see these. */}
      <div aria-hidden="true" className="absolute -left-[9999px] size-px overflow-hidden">
        <label htmlFor="website">Leave this empty</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <input ref={started} type="hidden" name="started" />
      <input ref={source} type="hidden" name="source" />

      <div className="grid gap-6 sm:grid-cols-2">
        <Field id="fullName" label="Full name" required error={errors.fullName}>
          <input
            id="fullName"
            name="fullName"
            autoComplete="name"
            maxLength={LIMITS.fullName}
            defaultValue={v.fullName}
            aria-invalid={errors.fullName ? true : undefined}
            aria-describedby={describe("fullName")}
            required
            className={fieldClass}
          />
        </Field>
        <Field id="email" label="Email" required error={errors.email}>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            spellCheck={false}
            maxLength={LIMITS.email}
            defaultValue={v.email}
            aria-invalid={errors.email ? true : undefined}
            aria-describedby={describe("email")}
            required
            className={fieldClass}
          />
        </Field>
        <Field id="phone" label="Phone / WhatsApp" hint="With the country code, for example +234." error={errors.phone}>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            maxLength={LIMITS.phone}
            defaultValue={v.phone}
            aria-invalid={errors.phone ? true : undefined}
            aria-describedby={describe("phone", true)}
            className={fieldClass}
          />
        </Field>
        <Field id="service" label="Service" required error={errors.service}>
          <select
            id="service"
            name="service"
            defaultValue={v.service ?? ""}
            aria-invalid={errors.service ? true : undefined}
            aria-describedby={describe("service")}
            required
            className={`${fieldClass} appearance-none bg-[url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' fill='none'%3E%3Cpath d='M1 1.5l5 5 5-5' stroke='white' stroke-width='1.5'/%3E%3C/svg%3E")] bg-[position:right_1rem_center] bg-no-repeat pr-10`}
          >
            <option value="" disabled>
              Select a service
            </option>
            {SERVICE_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </Field>
        <Field id="destination" label="Destination" hint="If you have one in mind." error={errors.destination}>
          <input
            id="destination"
            name="destination"
            maxLength={LIMITS.destination}
            defaultValue={v.destination}
            aria-describedby={describe("destination", true)}
            className={fieldClass}
          />
        </Field>
        <Field id="travelDates" label="Travel dates" hint="Rough dates are fine, for example April 2027." error={errors.travelDates}>
          <input
            id="travelDates"
            name="travelDates"
            maxLength={LIMITS.travelDates}
            defaultValue={v.travelDates}
            aria-describedby={describe("travelDates", true)}
            className={fieldClass}
          />
        </Field>
        <Field id="travellers" label="Number of travellers" error={errors.travellers}>
          <input
            id="travellers"
            name="travellers"
            type="number"
            inputMode="numeric"
            min={1}
            max={500}
            defaultValue={v.travellers}
            aria-invalid={errors.travellers ? true : undefined}
            aria-describedby={describe("travellers")}
            className={`${fieldClass} tabular-nums`}
          />
        </Field>
      </div>

      <Field id="message" label="Message" required error={errors.message}>
        <textarea
          id="message"
          name="message"
          rows={6}
          maxLength={LIMITS.message}
          defaultValue={v.message}
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={describe("message")}
          required
          className={`${fieldClass} resize-y`}
        />
      </Field>

      <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
        <button type="submit" className="btn btn-sun disabled:opacity-70" disabled={pending}>
          {pending ? "Sending…" : "Send Message"}
          <ArrowRightIcon className="size-4" />
        </button>
        <p className="text-sm text-faint">We reply by email or WhatsApp. We never share your details.</p>
      </div>
      <p aria-live="polite" className="sr-only">
        {pending ? "Sending your enquiry" : ""}
      </p>
    </form>
  );
}

/** Reads the link's ?service=… so the right service is already chosen. */
export function PrefilledEnquiryForm() {
  const params = useSearchParams();
  const prefill = prefillFrom(params);
  return <EnquiryForm key={params.toString()} prefill={prefill} />;
}
