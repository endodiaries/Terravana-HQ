"use client";

/** The last resort, if the whole site fails: plain and self-contained. */
export default function GlobalError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, background: "#0a0a0a", color: "#fff", fontFamily: "system-ui, sans-serif" }}>
        <main style={{ maxWidth: 560, margin: "0 auto", padding: "20vh 24px" }}>
          <h1 style={{ fontSize: 40, letterSpacing: "-0.04em", margin: 0 }}>Terravana is taking a short break</h1>
          <p style={{ color: "rgba(255,255,255,.7)", fontSize: 18 }}>Please try again in a moment, or message us on WhatsApp: +234 808 233 9510.</p>
          <button type="button" onClick={reset} style={{ marginTop: 24, background: "#fece00", color: "#0f0f0f", border: 0, borderRadius: 999, padding: "14px 28px", fontWeight: 600, fontSize: 16, cursor: "pointer" }}>
            Try again
          </button>
        </main>
      </body>
    </html>
  );
}
