"use client";

import { useEffect } from "react";
import Link from "next/link";
import { OFFICE_CONTACT } from "../data/site";

export default function RouteError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Oryx route error boundary triggered:", error);
  }, [error]);

  return (
    <div className="on-paper min-h-[70vh] flex items-center py-20">
      <div className="shell max-w-2xl grid gap-6">
        <p className="meta text-[var(--maroon-ink)]">
          500 · Unexpected application error
        </p>
        <h1 className="h-display">
          This page encountered an interruption.
        </h1>
        <p className="body-lg measure text-[var(--ink)]">
          Try reloading this route below. If the issue persists, return to the
          homepage or reach the Oryx office directly.
        </p>

        <div className="flex flex-wrap items-center gap-4 pt-2">
          <button
            type="button"
            onClick={() => reset()}
            className="btn min-h-[2.75rem]"
          >
            Try again
          </button>
          <Link href="/" className="btn btn--outline min-h-[2.75rem]">
            Return home
          </Link>
        </div>

        <div className="panel p-6 grid gap-2 mt-4">
          <p className="meta">Direct office fallback</p>
          <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
            <a
              href={`mailto:${OFFICE_CONTACT.email}`}
              className="link-type font-medium"
            >
              {OFFICE_CONTACT.email}
            </a>
            <a
              href={OFFICE_CONTACT.phoneHref}
              className="link-type tnum font-medium"
            >
              {OFFICE_CONTACT.phoneDisplay}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
