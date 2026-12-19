import { Fragment, type CSSProperties, type ReactNode } from "react";

/**
 * Text that types in letter by letter from the left (owner, 19 Dec 2026). Put it inside an element
 * marked data-type; ScrollEffects adds .is-typed when that element enters the screen.
 * The letters are laid out here, on the server, so nothing rewrites the page in the browser.
 * Words stay whole so lines wrap as before, and screen readers read the sentence from a hidden copy.
 * Anything other than plain text is shown as it is.
 */
export function Typed({ children }: { children: ReactNode }) {
  if (typeof children !== "string") return <>{children}</>;
  const text = children.replace(/\s+/g, " ").trim();
  let index = 0;
  return (
    <>
      <span aria-hidden="true">
        {text.split(" ").map((word, w) => (
          <Fragment key={w}>
            {w ? " " : null}
            <span className="type-word">
              {Array.from(word).map((letter) => {
                const i = index++;
                return (
                  <span key={i} className="type-char" style={{ "--i": i } as CSSProperties}>
                    {letter}
                  </span>
                );
              })}
            </span>
          </Fragment>
        ))}
      </span>
      <span className="sr-only">{text}</span>
    </>
  );
}
