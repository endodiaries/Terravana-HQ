/**
 * The enquiry form's rules, shared by the form (labels, prefill) and the server (checks).
 * The database checks the same limits again in submit_enquiry().
 */

/** Service choices: the old site's list, plus flights and hotels from the revamp plan. */
export const SERVICE_OPTIONS = [
  { value: "travel-planning", label: "Travel planning" },
  { value: "visa", label: "Visa services" },
  { value: "flight-booking", label: "Flight booking" },
  { value: "hotel-reservations", label: "Hotel reservations" },
  { value: "package", label: "Package" },
  { value: "corporate", label: "Corporate travel" },
  { value: "custom", label: "Custom experience" },
  { value: "other", label: "Other" },
] as const;

export type ServiceValue = (typeof SERVICE_OPTIONS)[number]["value"];
export const isService = (v: string): v is ServiceValue => SERVICE_OPTIONS.some((o) => o.value === v);
export const serviceLabel = (v: string) => SERVICE_OPTIONS.find((o) => o.value === v)?.label ?? "Other";

export type EnquiryField = "fullName" | "email" | "phone" | "service" | "destination" | "travelDates" | "travellers" | "message";

export type EnquiryValues = {
  fullName: string;
  email: string;
  phone: string;
  service: string;
  destination: string;
  travelDates: string;
  travellers: string;
  message: string;
};

export type Enquiry = Omit<EnquiryValues, "travellers" | "service"> & { service: ServiceValue; travellers: number | null };

export const LIMITS = {
  fullName: 120,
  email: 254,
  phone: 40,
  destination: 120,
  travelDates: 120,
  message: 5000,
} as const;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type Get = (key: string) => FormDataEntryValue | null;
const read = (get: Get, key: string, max: number) => String(get(key) ?? "").trim().slice(0, max);

/** Reads and checks a submitted form. Returns the values (to refill the form) and any errors. */
export function parseEnquiry(get: Get): { values: EnquiryValues; errors: Partial<Record<EnquiryField, string>>; enquiry?: Enquiry } {
  const values: EnquiryValues = {
    fullName: read(get, "fullName", LIMITS.fullName),
    email: read(get, "email", LIMITS.email).toLowerCase(),
    phone: read(get, "phone", LIMITS.phone),
    service: read(get, "service", 40),
    destination: read(get, "destination", LIMITS.destination),
    travelDates: read(get, "travelDates", LIMITS.travelDates),
    travellers: read(get, "travellers", 4),
    message: read(get, "message", LIMITS.message),
  };

  const errors: Partial<Record<EnquiryField, string>> = {};
  if (!values.fullName) errors.fullName = "Enter your full name.";
  if (!EMAIL_RE.test(values.email)) errors.email = "Enter an email address like name@example.com.";
  if (values.phone && values.phone.replace(/\D/g, "").length < 7) errors.phone = "Enter a full phone or WhatsApp number, or leave it empty.";
  if (!isService(values.service)) errors.service = "Choose the service you need.";
  let travellers: number | null = null;
  if (values.travellers) {
    const n = Number(values.travellers);
    if (!Number.isInteger(n) || n < 1 || n > 500) errors.travellers = "Enter a number from 1 to 500, or leave it empty.";
    else travellers = n;
  }
  if (!values.message) errors.message = "Tell us a little about your trip.";

  if (Object.keys(errors).length) return { values, errors };
  return {
    values,
    errors,
    enquiry: { ...values, service: values.service as ServiceValue, travellers },
  };
}

/** True when a message looks like link spam: more than three web addresses. */
export function looksLikeSpam(message: string): boolean {
  return (message.match(/https?:\/\/|www\./gi) ?? []).length > 3;
}

/**
 * What the form starts with when a button links to it, for example
 * /contact?service=package&package=Visa%20%2B%20Flight%20%2B%20Hotel.
 */
export function prefillFrom(params: { get(name: string): string | null }): Partial<EnquiryValues> {
  const service = params.get("service") ?? "";
  const destination = (params.get("destination") ?? "").slice(0, LIMITS.destination);
  const pkg = (params.get("package") ?? "").slice(0, 80);
  const interest = (params.get("interest") ?? "").slice(0, 80);

  let message = "";
  if (pkg) message = `I'd like a quote for the ${pkg} package.`;
  else if (interest && destination) message = `I'm interested in ${interest.toLowerCase()} in ${destination}.`;
  else if (interest) message = `I'm interested in ${interest.toLowerCase()}.`;
  else if (destination) message = `I'd like to plan a trip to ${destination}.`;

  return {
    ...(isService(service) ? { service } : {}),
    ...(destination ? { destination } : {}),
    ...(message ? { message: `${message} ` } : {}),
  };
}
