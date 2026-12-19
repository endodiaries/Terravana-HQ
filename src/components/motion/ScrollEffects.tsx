"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Site-wide scroll motion, kept out of the first page load:
 * - [data-reveal] fades up once when it enters the screen (IntersectionObserver, no library).
 * - [data-type] types its letters in from the left, once, when it enters the screen (owner, 19 Dec 2026).
 *   The letters are laid out by <Typed>; this only adds .is-typed.
 * - [data-words] lights its words from grey to white as it scrolls through, like the reference.
 *   It works with [data-type] too: the text types in, then its words light up as it scrolls.
 *   GSAP and ScrollTrigger load only when such a paragraph exists, after the page is idle.
 * Parts of a page that stream in after it loads are picked up too (a MutationObserver), so nothing
 * stays hidden. Reduced motion: everything is shown at once and nothing moves.
 */
export function ScrollEffects() {
  const pathname = usePathname();

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const seen = new WeakSet<Element>();
    const lit = new WeakSet<Element>();
    let cancelled = false;

    const show = (el: Element) => {
      if (el.hasAttribute("data-reveal")) el.classList.add("is-visible");
      if (el.hasAttribute("data-type")) el.classList.add("is-typed");
    };

    const observer =
      "IntersectionObserver" in window
        ? new IntersectionObserver(
            (entries) => {
              for (const entry of entries) {
                if (!entry.isIntersecting) continue;
                show(entry.target);
                observer?.unobserve(entry.target);
              }
            },
            { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
          )
        : undefined;

    // Words that light up as they scroll, with GSAP loaded once, when first needed.
    type Gsap = (typeof import("gsap"))["gsap"];
    let gsapReady: Promise<Gsap | null> | undefined;
    const reverts: (() => void)[] = [];
    const lightWords = (paragraphs: HTMLElement[]) => {
      gsapReady ??= new Promise((resolve) => {
        const idle = window.requestIdleCallback ?? ((cb: () => void) => window.setTimeout(cb, 200));
        idle(async () => {
          const [{ gsap }, { ScrollTrigger }] = await Promise.all([import("gsap"), import("gsap/ScrollTrigger")]);
          gsap.registerPlugin(ScrollTrigger);
          resolve(cancelled ? null : gsap);
        });
      });
      void gsapReady.then(async (gsap) => {
        if (!gsap || cancelled) return;
        const ctx = gsap.context(() => {
          for (const p of paragraphs) {
            gsap.fromTo(
              wordsOf(p),
              { opacity: 0.5 },
              {
                opacity: 1,
                ease: "none",
                stagger: 0.08,
                scrollTrigger: { trigger: p, start: "top 82%", end: "bottom 45%", scrub: 0.6 },
              },
            );
          }
        });
        reverts.push(() => ctx.revert());
        const { ScrollTrigger } = await import("gsap/ScrollTrigger");
        ScrollTrigger.refresh();
      });
    };

    const scan = () => {
      for (const el of document.querySelectorAll("[data-reveal], [data-type]")) {
        if (seen.has(el)) continue;
        seen.add(el);
        if (reduced || !observer) show(el);
        else observer.observe(el);
      }
      if (reduced) return;
      const fresh = Array.from(document.querySelectorAll<HTMLElement>("[data-words]")).filter((p) => !lit.has(p));
      fresh.forEach((p) => lit.add(p));
      if (fresh.length) lightWords(fresh);
    };

    scan();
    let queued = 0;
    const mutations = new MutationObserver(() => {
      if (queued) return;
      queued = window.requestAnimationFrame(() => {
        queued = 0;
        scan();
      });
    });
    mutations.observe(document.body, { childList: true, subtree: true });

    return () => {
      cancelled = true;
      observer?.disconnect();
      mutations.disconnect();
      if (queued) window.cancelAnimationFrame(queued);
      reverts.forEach((revert) => revert());
    };
  }, [pathname]);

  return null;
}

/** The words to light up: a typed paragraph already has them (<Typed>), plain text is split here. */
function wordsOf(el: HTMLElement): HTMLElement[] {
  const typed = Array.from(el.querySelectorAll<HTMLElement>(".type-word"));
  return typed.length ? typed : splitWords(el);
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
