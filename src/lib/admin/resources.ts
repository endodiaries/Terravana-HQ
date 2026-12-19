/**
 * What the admin can edit, one entry per content type. The edit forms are drawn from these
 * fields and the server checks every save against the same rules, so the two never drift.
 * The database checks again (column limits and RLS: only admins may write).
 */

export type FieldType = "text" | "textarea" | "longtext" | "number" | "lines" | "checkbox" | "select" | "photo" | "photos" | "slug";

export type FieldDef = {
  name: string;
  label: string;
  type: FieldType;
  required?: boolean;
  max?: number;
  min?: number;
  hint?: string;
  options?: { value: string; label: string }[];
};

export type ResourceKey = "services" | "destinations" | "packages" | "experiences" | "testimonials" | "posts" | "stats";

export type ResourceDef = {
  key: ResourceKey;
  /** Its address in the admin, /admin/<path>. */
  path: string;
  table: ResourceKey;
  /** The cache tag the site reads it with (src/lib/content.ts). */
  tag: ResourceKey;
  /** Singular and plural names, in sentence case. */
  one: string;
  many: string;
  intro: string;
  /** The column shown as each row's name in the list. */
  titleField: string;
  /** Whether the owner can add and remove entries (the others are the site's fixed structure). */
  canCreate: boolean;
  order: { column: string; ascending: boolean };
  fields: FieldDef[];
  /** Where the entry appears on the site, for the "View on the site" link. */
  publicPath?: (row: Record<string, unknown>) => string | null;
};

const PUBLISHED: FieldDef = {
  name: "published",
  label: "Show on the website",
  type: "checkbox",
  hint: "Untick to hide it without deleting it.",
};

const PRICE: FieldDef = {
  name: "starting_price_usd",
  label: "Starting from (US dollars)",
  type: "number",
  min: 0,
  max: 1_000_000,
  hint: "A whole number, for example 4500. Leave empty to show “Custom quote”.",
};

export const RESOURCES: Record<ResourceKey, ResourceDef> = {
  services: {
    key: "services",
    path: "services",
    table: "services",
    tag: "services",
    one: "Service",
    many: "Services",
    intro: "The four main services, the visa services and the extra services on the Services page.",
    titleField: "title",
    canCreate: false,
    order: { column: "position", ascending: true },
    fields: [
      { name: "title", label: "Name", type: "text", required: true, max: 120 },
      { name: "summary", label: "Short description", type: "textarea", required: true, max: 600 },
      { name: "includes", label: "What's included", type: "lines", max: 20, hint: "One item per line. Shown on the service's own page." },
      PUBLISHED,
    ],
    publicPath: (r) =>
      r.kind === "main" ? (r.slug === "visa-processing" ? "/visa-services" : `/services/${r.slug}`) : r.kind === "visa" ? "/visa-services" : "/services",
  },
  destinations: {
    key: "destinations",
    path: "destinations",
    table: "destinations",
    tag: "destinations",
    one: "Destination",
    many: "Destinations",
    intro: "The six regions: prices, highlights, the main photo and a photo gallery.",
    titleField: "name",
    canCreate: false,
    order: { column: "position", ascending: true },
    fields: [
      { name: "name", label: "Name", type: "text", required: true, max: 80 },
      {
        name: "summary",
        label: "Highlights",
        type: "text",
        required: true,
        max: 200,
        hint: "Separated by commas, for example: Safari experiences, cultural immersions, luxury lodges.",
      },
      { name: "description", label: "About this destination", type: "textarea", max: 2000, hint: "Optional. Shown under “What to expect” on its page." },
      PRICE,
      { name: "image_public_id", label: "Main photo", type: "photo", hint: "Replaces the placeholder photo. A wide landscape photo works best." },
      { name: "gallery_public_ids", label: "Gallery", type: "photos", max: 12, hint: "Up to 12 photos, shown on the destination's page." },
      PUBLISHED,
    ],
    publicPath: (r) => `/destinations/${r.slug}`,
  },
  packages: {
    key: "packages",
    path: "packages",
    table: "packages",
    tag: "packages",
    one: "Package",
    many: "Packages",
    intro: "The visa, travel + visa and corporate packages.",
    titleField: "name",
    canCreate: false,
    order: { column: "position", ascending: true },
    fields: [
      { name: "name", label: "Name", type: "text", required: true, max: 120 },
      { name: "includes", label: "What's included", type: "lines", required: true, max: 12, hint: "One item per line." },
      PRICE,
      PUBLISHED,
    ],
    publicPath: () => "/packages",
  },
  experiences: {
    key: "experiences",
    path: "experiences",
    table: "experiences",
    tag: "experiences",
    one: "Experience",
    many: "Experiences",
    intro: "The six kinds of experience on the Experiences page and the homepage.",
    titleField: "name",
    canCreate: false,
    order: { column: "position", ascending: true },
    fields: [
      { name: "name", label: "Name", type: "text", required: true, max: 120 },
      { name: "summary", label: "Short description", type: "textarea", required: true, max: 400 },
      { name: "image_public_id", label: "Photo", type: "photo", hint: "Replaces the placeholder photo. A tall portrait photo works best." },
      PUBLISHED,
    ],
    publicPath: () => "/experiences",
  },
  testimonials: {
    key: "testimonials",
    path: "stories",
    table: "testimonials",
    tag: "testimonials",
    one: "Client story",
    many: "Client stories",
    intro: "Real words from real clients, with their permission. The homepage and the Client stories page show them once one is live.",
    titleField: "client_name",
    canCreate: true,
    order: { column: "position", ascending: true },
    fields: [
      {
        name: "kind",
        label: "Type of story",
        type: "select",
        required: true,
        options: [
          { value: "travel", label: "Travel story" },
          { value: "visa", label: "Visa success story" },
        ],
      },
      { name: "client_name", label: "Client's name", type: "text", required: true, max: 120, hint: "As they agreed to be named, for example “Ada O.”" },
      { name: "quote", label: "Their words", type: "textarea", required: true, max: 2000 },
      { name: "destination", label: "Destination or visa", type: "text", max: 120, hint: "Optional, for example “Zanzibar” or “UK visitor visa”." },
      { name: "detail", label: "Extra detail", type: "text", max: 120, hint: "Optional, for example “Honeymoon, 2026”." },
      { name: "photo_public_id", label: "Client's photo", type: "photo", hint: "Optional, only with their permission." },
      { name: "position", label: "Order", type: "number", min: 0, max: 999, hint: "Lower numbers come first." },
      PUBLISHED,
    ],
    publicPath: () => "/stories",
  },
  posts: {
    key: "posts",
    path: "journal",
    table: "posts",
    tag: "posts",
    one: "Article",
    many: "Journal",
    intro: "Articles for the Journal. The homepage shows the latest three once one is live.",
    titleField: "title",
    canCreate: true,
    order: { column: "created_at", ascending: false },
    fields: [
      { name: "title", label: "Title", type: "text", required: true, max: 200 },
      {
        name: "slug",
        label: "Web address",
        type: "slug",
        max: 80,
        hint: "Lowercase words joined by dashes, for example uk-visitor-visa-guide. Leave empty to make one from the title.",
      },
      {
        name: "category",
        label: "Category",
        type: "select",
        required: true,
        options: [
          { value: "destinations", label: "Destinations" },
          { value: "visa", label: "Visa guides" },
          { value: "planning", label: "Travel planning" },
        ],
      },
      { name: "excerpt", label: "Short summary", type: "textarea", max: 300, hint: "One or two sentences, shown on the article cards and in Google." },
      {
        name: "body",
        label: "Article",
        type: "longtext",
        required: true,
        max: 50000,
        hint: "Leave a blank line between paragraphs. Start a line with “## ” for a heading, “### ” for a smaller heading, “- ” for a list item and “> ” for a quote.",
      },
      { name: "cover_public_id", label: "Cover photo", type: "photo", hint: "Optional. A wide landscape photo works best." },
      { ...PUBLISHED, label: "Show on the website", hint: "The publish date is set the first time you tick this." },
    ],
    publicPath: (r) => (r.published ? `/journal/${r.slug}` : null),
  },
  stats: {
    key: "stats",
    path: "figures",
    table: "stats",
    tag: "stats",
    one: "Figure",
    many: "Figures",
    intro: "The figures in the homepage's “About” section. Only real, checkable numbers: each shows once it has a value and is ticked.",
    titleField: "label",
    canCreate: false,
    order: { column: "position", ascending: true },
    fields: [
      { name: "label", label: "What it counts", type: "text", required: true, max: 80 },
      { name: "value", label: "Figure", type: "text", max: 20, hint: "For example 500+ or 12. Leave empty until you have the real number." },
      { ...PUBLISHED, hint: "Needs a figure first." },
    ],
    publicPath: () => "/",
  },
};

export const resourceByPath = (path: string): ResourceDef | null => Object.values(RESOURCES).find((r) => r.path === path) ?? null;

export type FieldErrors = Record<string, string>;

const SLUG_RE = /^[a-z0-9]+(-[a-z0-9]+)*$/;

export function slugify(s: string): string {
  return s
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80)
    .replace(/-+$/, "");
}

/** A Cloudinary public ID: letters, numbers, dashes, underscores, dots and folders. */
const PUBLIC_ID_RE = /^[\w\-./]{1,255}$/;

type Get = { get(k: string): FormDataEntryValue | null; getAll(k: string): FormDataEntryValue[] };

/** Reads a submitted edit form into a row for the database, with an error per field. */
export function parseRecord(def: ResourceDef, form: Get): { values: Record<string, unknown>; errors: FieldErrors } {
  const values: Record<string, unknown> = {};
  const errors: FieldErrors = {};
  for (const f of def.fields) {
    const raw = String(form.get(f.name) ?? "").trim();
    switch (f.type) {
      case "checkbox":
        values[f.name] = form.get(f.name) === "on";
        break;
      case "number": {
        if (!raw) {
          if (f.required) errors[f.name] = `Enter ${f.label.toLowerCase()}.`;
          values[f.name] = f.name === "position" ? 0 : null;
          break;
        }
        const n = Number(raw.replace(/[,\s$]/g, ""));
        if (!Number.isInteger(n) || (f.min != null && n < f.min) || (f.max != null && n > f.max)) {
          errors[f.name] = `Enter a whole number${f.min != null && f.max != null ? ` from ${f.min} to ${f.max.toLocaleString("en-US")}` : ""}.`;
        }
        values[f.name] = n;
        break;
      }
      case "lines": {
        const lines = raw.split("\n").map((l) => l.trim()).filter(Boolean);
        if (f.required && !lines.length) errors[f.name] = "Add at least one line.";
        if (f.max && lines.length > f.max) errors[f.name] = `Keep it to ${f.max} lines.`;
        if (lines.some((l) => l.length > 200)) errors[f.name] = "Keep each line under 200 characters.";
        values[f.name] = lines;
        break;
      }
      case "photos": {
        const typed = String(form.get(`${f.name}__lines`) ?? "").split("\n");
        const ids = [...form.getAll(f.name).map(String), ...typed].map((v) => v.trim()).filter(Boolean);
        if (ids.some((id) => !PUBLIC_ID_RE.test(id))) errors[f.name] = "One of the photos is not valid. Remove it and upload it again.";
        if (f.max && ids.length > f.max) errors[f.name] = `Keep it to ${f.max} photos.`;
        values[f.name] = ids;
        break;
      }
      case "photo":
        if (raw && !PUBLIC_ID_RE.test(raw)) errors[f.name] = "That photo is not valid. Remove it and upload it again.";
        values[f.name] = raw || null;
        break;
      case "select":
        if (!f.options?.some((o) => o.value === raw)) errors[f.name] = `Choose ${f.label.toLowerCase()}.`;
        values[f.name] = raw;
        break;
      case "slug": {
        const slug = raw ? raw.toLowerCase() : slugify(String(form.get("title") ?? ""));
        if (!SLUG_RE.test(slug)) errors[f.name] = "Use lowercase letters, numbers and single dashes only.";
        values[f.name] = slug;
        break;
      }
      default: {
        if (f.required && !raw) errors[f.name] = `Enter ${f.label.toLowerCase()}.`;
        if (f.max && raw.length > f.max) errors[f.name] = `Keep it under ${f.max.toLocaleString("en-US")} characters (now ${raw.length.toLocaleString("en-US")}).`;
        // Optional text is stored as empty for columns that do not allow nulls, otherwise as null.
        values[f.name] = raw || (["excerpt", "description"].includes(f.name) ? "" : f.required ? "" : null);
      }
    }
  }
  if (def.key === "stats" && values.published && !values.value) errors.published = "Add the figure before showing it.";
  return { values, errors };
}
