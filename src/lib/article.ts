/**
 * Articles are written as plain text in the admin (phase 8), with a few simple marks:
 *   ## A heading        ### A smaller heading
 *   - a list item       > a quote
 * Blank lines separate paragraphs. No HTML is ever read from the text, so nothing in an
 * article can run code or break the page.
 */
export type Block =
  | { type: "p"; text: string }
  | { type: "h2" | "h3"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "quote"; text: string };

export function parseArticle(body: string): Block[] {
  const blocks: Block[] = [];
  for (const chunk of body.replace(/\r\n?/g, "\n").split(/\n\s*\n/)) {
    const lines = chunk.split("\n").map((l) => l.trim()).filter(Boolean);
    if (!lines.length) continue;
    const first = lines[0];
    if (first.startsWith("### ")) {
      blocks.push({ type: "h3", text: first.slice(4).trim() });
      if (lines.length > 1) blocks.push(...parseArticle(lines.slice(1).join("\n")));
    } else if (first.startsWith("## ")) {
      blocks.push({ type: "h2", text: first.slice(3).trim() });
      if (lines.length > 1) blocks.push(...parseArticle(lines.slice(1).join("\n")));
    } else if (lines.every((l) => /^[-*] /.test(l))) {
      blocks.push({ type: "ul", items: lines.map((l) => l.slice(2).trim()) });
    } else if (lines.every((l) => l.startsWith(">"))) {
      blocks.push({ type: "quote", text: lines.map((l) => l.replace(/^>\s?/, "")).join(" ") });
    } else {
      blocks.push({ type: "p", text: lines.join(" ") });
    }
  }
  return blocks;
}

/** Minutes to read, at about 220 words a minute; at least 1. */
export function readingMinutes(body: string): number {
  const words = body.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}

export const POST_CATEGORIES = {
  destinations: "Destinations",
  visa: "Visa guides",
  planning: "Travel planning",
} as const;

export const categoryLabel = (c: string) => POST_CATEGORIES[c as keyof typeof POST_CATEGORIES] ?? "Journal";
