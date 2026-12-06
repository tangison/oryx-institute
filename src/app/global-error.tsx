"use client";

import { useEffect } from "react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Oryx global error boundary triggered:", error);
  }, [error]);

  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          backgroundColor: "#F7F3EB",
          color: "#181713",
          fontFamily:
            '"Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "2rem 1.25rem",
        }}
      >
        <main style={{ maxWidth: "38rem", width: "100%" }}>
          <p
            style={{
              fontSize: "0.75rem",
              letterSpacing: "0.06em",
              textTransform: "uppercase",
              color: "#71111F",
              marginBottom: "0.75rem",
              fontWeight: 600,
            }}
          >
            500 · Recovery view
          </p>
          <h1
            style={{
              fontFamily: "Georgia, serif",
              fontSize: "clamp(2rem, 4vw, 3rem)",
              lineHeight: 1.12,
              margin: "0 0 1rem",
              fontWeight: 400,
            }}
          >
            Something interrupted this page.
          </h1>
          <p
            style={{
              fontSize: "1.0625rem",
              lineHeight: 1.65,
              color: "#3F3D37",
              margin: "0 0 1.75rem",
            }}
          >
            Reload the screen below, return to the homepage, or contact the
            Oryx Polytechnic Institute office directly.
          </p>

          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "0.75rem",
              marginBottom: "2rem",
            }}
          >
            <button
              type="button"
              onClick={() => reset()}
              style={{
                backgroundColor: "#71111F",
                color: "#FFF8EE",
                border: "none",
                borderRadius: "4px",
                padding: "0.85rem 1.4rem",
                fontSize: "0.9375rem",
                fontWeight: 600,
                cursor: "pointer",
                minHeight: "2.75rem",
              }}
            >
              Try again
            </button>
            <a
              href="/"
              style={{
                display: "inline-flex",
                alignItems: "center",
                border: "1px solid rgba(24, 23, 19, 0.28)",
                color: "#181713",
                borderRadius: "4px",
                padding: "0.85rem 1.4rem",
                fontSize: "0.9375rem",
                fontWeight: 600,
                textDecoration: "none",
                minHeight: "2.75rem",
              }}
            >
              Return home
            </a>
          </div>

          <p style={{ fontSize: "0.875rem", color: "#524F48", margin: 0 }}>
            Office contact:{" "}
            <a href="mailto:info@oryxinstitute.org" style={{ color: "#71111F" }}>
              info@oryxinstitute.org
            </a>{" "}
            ·{" "}
            <a href="tel:+264836764338" style={{ color: "#71111F" }}>
              083 676 4338
            </a>
          </p>
        </main>
      </body>
    </html>
  );
}
