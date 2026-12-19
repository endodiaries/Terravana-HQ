import { describe, expect, it } from "vitest";
import { enquiryAlert, enquiryConfirmation } from "@/lib/email/enquiry-emails";
import { looksLikeSpam, parseEnquiry, prefillFrom } from "@/lib/enquiry";

const form = (values: Record<string, string>) => (k: string) => values[k] ?? null;
const good = { fullName: "  Ada Obi ", email: "ADA@Example.com ", service: "visa", message: "A visa for the UK." };

describe("parseEnquiry", () => {
  it("accepts a valid enquiry and tidies it", () => {
    const { enquiry, errors } = parseEnquiry(form({ ...good, travellers: "2" }));
    expect(errors).toEqual({});
    expect(enquiry).toMatchObject({ fullName: "Ada Obi", email: "ada@example.com", service: "visa", travellers: 2 });
  });

  it("explains each missing or wrong field", () => {
    const { enquiry, errors, values } = parseEnquiry(form({ email: "nope", service: "spaceship", travellers: "0", phone: "12" }));
    expect(enquiry).toBeUndefined();
    expect(Object.keys(errors).sort()).toEqual(["email", "fullName", "message", "phone", "service", "travellers"]);
    expect(values.email).toBe("nope");
  });

  it("leaves optional fields empty", () => {
    const { enquiry } = parseEnquiry(form(good));
    expect(enquiry?.travellers).toBeNull();
    expect(enquiry?.phone).toBe("");
  });
});

describe("spam and prefill", () => {
  it("flags messages with many links", () => {
    expect(looksLikeSpam("see https://a.com https://b.com www.c.com http://d.com")).toBe(true);
    expect(looksLikeSpam("My itinerary: https://example.com")).toBe(false);
  });

  it("prefills from the button that linked to the form", () => {
    const p = (q: string) => prefillFrom(new URLSearchParams(q));
    expect(p("service=package&package=Visa%20%2B%20Flight%20%2B%20Hotel")).toEqual({
      service: "package",
      message: "I'd like a quote for the Visa + Flight + Hotel package. ",
    });
    expect(p("service=travel-planning&destination=Africa")).toMatchObject({ service: "travel-planning", destination: "Africa" });
    expect(p("service=hack")).toEqual({});
  });
});

describe("emails", () => {
  const { enquiry } = parseEnquiry(form({ ...good, fullName: "<b>Ada</b> Obi", message: "<script>x</script>" }));

  it("escapes what the visitor typed", () => {
    const alert = enquiryAlert(enquiry!, "ref-1");
    expect(alert.html).not.toContain("<script>");
    expect(alert.html).toContain("&lt;script&gt;");
    expect(alert.subject).toBe("New enquiry: Visa services from <b>Ada</b> Obi");
  });

  it("thanks the visitor by first name", () => {
    expect(enquiryConfirmation(enquiry!).text).toContain("Thank you, <b>Ada</b>.");
    expect(enquiryConfirmation(enquiry!).html).toContain("Thank you, &lt;b&gt;Ada&lt;/b&gt;.");
  });
});
