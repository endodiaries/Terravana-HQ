"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Site-wide scroll motion, kept out of the first page load:
 * - [data-reveal] fades up once when it enters the screen (IntersectionObserver, no library).
 * - [data-words] lights its words from grey to white as it scrolls through, like the reference.
 *   GSAP and ScrollTrigger load only when such a paragraph exists, after the page is idle.
 * Reduced motion: everything is shown at once and nothing moves.
 */
export function ScrollEffects() {
  const pathname = usePathname();

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const revealed = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));

    let observer: IntersectionObserver | undefined;
    if (reduced || !("IntersectionObserver" in window)) {
      revealed.forEach((el) => el.classList.add("is-visible"));
    } else {
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            entry.target.classList.add("is-visible");
            observer?.unobserve(entry.target);
          }
        },
        { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
      );
      revealed.forEach((el) => observer?.observe(el));
    }

    const paragraphs = Array.from(document.querySelectorAll<HTMLElement>("[data-words]"));
    let cleanupWords: (() => void) | undefined;
    let cancelled = false;

    if (!reduced && paragraphs.length) {
      const start = async () => {
        const [{ gsap }, { ScrollTrigger }] = await Promise.all([import("gsap"), import("gsap/ScrollTrigger")]);
        if (cancelled) return;
        gsap.registerPlugin(ScrollTrigger);
        const ctx = gsap.context(() => {
          for (const p of paragraphs) {
            const words = splitWords(p);
            gsap.fromTo(
              words,
              { opacity: 0.28 },
              {
                opacity: 1,
                ease: "none",
                stagger: 0.08,
                scrollTrigger: { trigger: p, start: "top 82%", end: "bottom 45%", scrub: 0.6 },
              },
            );
          }
        });
        cleanupWords = () => ctx.revert();
      };
      const idle = window.requestIdleCallback ?? ((cb: () => void) => window.setTimeout(cb, 200));
      idle(() => void start());
    }

    return () => {
      cancelled = true;
      observer?.disconnect();
      cleanupWords?.();
    };
  }, [pathname]);

  return null;
}

/** Wraps each word of a plain-text paragraph in a span once. The words stay readable text. */
function splitWords(el: HTMLElement): HTMLElement[] {
  if (el.dataset.wordsSplit === "true") return Array.from(el.querySelectorAll<HTMLElement>("[data-word]"));
  const text = el.textContent ?? "";
  el.textContent = "";
  const words: HTMLElement[] = [];
  for (const part of text.split(/(\s+)/)) {
    if (!part) continue;
    if (/^\s+$/.test(part)) {
      el.append(part);
      continue;
    }
    const span = document.createElement("span");
    span.dataset.word = "";
    span.textContent = part;
    el.append(span);
    words.push(span);
  }
  el.dataset.wordsSplit = "true";
  return words;
}
