import { describe, expect, it } from "vitest";
import { RESOURCES, parseRecord, resourceByPath, slugify } from "@/lib/admin/resources";

const form = (values: Record<string, string | string[]>) => ({
  get: (k: string) => {
    const v = values[k];
    return v == null ? null : Array.isArray(v) ? (v[0] ?? null) : v;
  },
  getAll: (k: string) => {
    const v = values[k];
    return v == null ? [] : Array.isArray(v) ? v : [v];
  },
});

describe("admin content checks", () => {
  it("reads a destination: price, highlights and the published box", () => {
    const { values, errors } = parseRecord(
      RESOURCES.destinations,
      form({ name: "Africa", summary: "Safari, lodges", starting_price_usd: "$4,500", published: "on", gallery_public_ids: ["terravana/a", "terravana/b"] }),
    );
    expect(errors).toEqual({});
    expect(values).toMatchObject({ starting_price_usd: 4500, published: true, image_public_id: null, gallery_public_ids: ["terravana/a", "terravana/b"], description: "" });
  });

  it("refuses a bad price and an empty name", () => {
    const { errors } = parseRecord(RESOURCES.destinations, form({ name: "", summary: "x", starting_price_usd: "abc" }));
    expect(Object.keys(errors).sort()).toEqual(["name", "starting_price_usd"]);
  });

  it("an empty price means Custom quote", () => {
    const { values } = parseRecord(RESOURCES.packages, form({ name: "Visa + Flight + Hotel", includes: "Flight booking\n\n Hotel " }));
    expect(values.starting_price_usd).toBeNull();
    expect(values.includes).toEqual(["Flight booking", "Hotel"]);
  });

  it("makes an article's web address from its title", () => {
    const { values, errors } = parseRecord(RESOURCES.posts, form({ title: "UK Visitor Visa: A Guide!", category: "visa", body: "Text" }));
    expect(errors).toEqual({});
    expect(values.slug).toBe("uk-visitor-visa-a-guide");
    expect(slugify("Ça va, Zürich?")).toBe("ca-va-zurich");
  });

  it("refuses odd photo IDs and unknown choices", () => {
    const { errors } = parseRecord(RESOURCES.testimonials, form({ kind: "spam", client_name: "Ada", quote: "Great", photo_public_id: "<script>" }));
    expect(Object.keys(errors).sort()).toEqual(["kind", "photo_public_id"]);
  });

  it("a figure needs a number before it shows", () => {
    expect(parseRecord(RESOURCES.stats, form({ label: "Clients served", published: "on" })).errors.published).toBeDefined();
    expect(parseRecord(RESOURCES.stats, form({ label: "Clients served", value: "500+", published: "on" })).errors).toEqual({});
  });

  it("finds sections by their admin address only", () => {
    expect(resourceByPath("stories")?.key).toBe("testimonials");
    expect(resourceByPath("admins")).toBeNull();
    expect(resourceByPath("enquiries")).toBeNull();
  });
});
