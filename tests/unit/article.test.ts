import { describe, expect, it } from "vitest";
import { parseArticle, readingMinutes } from "@/lib/article";
import { formatDate } from "@/lib/format";

describe("parseArticle", () => {
  it("reads headings, paragraphs, lists and quotes", () => {
    const body = "Intro line one\nline two.\n\n## Before you go\nPack light.\n\n- Passport\n- Ticket\n\n> Travel well.";
    expect(parseArticle(body)).toEqual([
      { type: "p", text: "Intro line one line two." },
      { type: "h2", text: "Before you go" },
      { type: "p", text: "Pack light." },
      { type: "ul", items: ["Passport", "Ticket"] },
      { type: "quote", text: "Travel well." },
    ]);
  });

  it("keeps HTML as plain text", () => {
    expect(parseArticle("<script>alert(1)</script>")).toEqual([{ type: "p", text: "<script>alert(1)</script>" }]);
  });
});

describe("reading time and dates", () => {
  it("is at least a minute", () => {
    expect(readingMinutes("short")).toBe(1);
    expect(readingMinutes(Array(660).fill("word").join(" "))).toBe(3);
  });
  it("formats in Lagos time", () => {
    expect(formatDate("2026-12-31T23:30:00Z")).toBe("1 January 2027");
    expect(formatDate(null)).toBe("");
  });
});
