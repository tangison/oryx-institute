"use client";

import { useEffect } from "react";
import "./globals.css";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Oryx global error boundary triggered:", error.digest ?? error.name);
  }, [error]);

  return (
    <html lang="en">
      <body className="min-h-screen bg-[var(--paper)] text-[var(--ink)] flex items-center justify-center px-5 py-8">
        <main className="max-w-xl w-full panel p-8 md:p-10 grid gap-5">
          <p className="text-xs font-semibold tracking-[0.06em] uppercase text-[var(--maroon-ink)]">
            500 · Recovery view
          </p>
          <h1 className="h-section">Something interrupted this page.</h1>
          <p className="text-[var(--ink-60)] leading-relaxed">
            Reload the screen below, return to the homepage, or contact the Oryx
            Polytechnic Institute office directly.
          </p>

          <div className="flex flex-wrap gap-3 pt-1">
            <button type="button" onClick={() => reset()} className="btn">
              Try again
            </button>
            <a href="/" className="btn btn--outline">
              Return home
            </a>
          </div>

          <p className="text-sm text-[var(--ink-60)] pt-1">
            Office contact:{" "}
            <a href="mailto:info@oryxinstitute.org" className="link-type">
              info@oryxinstitute.org
            </a>{" "}
            ·{" "}
            <a href="tel:+264836764338" className="link-type">
              +264 83 676 4338
            </a>
          </p>
        </main>
      </body>
    </html>
  );
}
