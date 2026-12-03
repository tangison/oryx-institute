import Image from "next/image";
import type { ReactNode } from "react";

/**
 * Interior page head: eyebrow, Radley H1, lede paragraph, hairline
 * foot, with an optional quiet full-bleed background photograph.
 */
export function PageHead({
  eyebrow,
  title,
  children,
  tone = "paper",
  imageSrc,
  imagePosition = "center center",
}: {
  eyebrow?: string;
  title: ReactNode;
  children?: ReactNode;
  /** Dense reference pages may deliberately open on ink. */
  tone?: "paper" | "ink";
  /** Optional full-bleed decorative background photograph on paper heads. */
  imageSrc?: string;
  /** Optional object-position override for the background photograph. */
  imagePosition?: string;
}) {
  const hasMedia = Boolean(imageSrc) && tone === "paper";
  return (
    <header
      className={`page-head page-head--screen page-head--${tone}${hasMedia ? " page-head--media" : ""}`}
      data-sc-act={hasMedia ? "scrub" : "flow"}
    >
      {hasMedia && imageSrc ? (
        <>
          <div className="page-head__media" data-sc-parallax="0.18" aria-hidden="true">
            <Image
              src={imageSrc}
              alt=""
              fill
              priority
              sizes="100vw"
              className="object-cover"
              style={{ objectPosition: imagePosition }}
            />
          </div>
          <div className="page-head__scrim" aria-hidden="true" />
        </>
      ) : null}
      <div className="shell page-head__inner" data-sc-in>
        {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
        <h1 className="h-display mt-4 max-w-[22ch]">{title}</h1>
        {children ? (
          <div className="measure mt-7 body-lg text-soft">{children}</div>
        ) : null}
      </div>
    </header>
  );
}
