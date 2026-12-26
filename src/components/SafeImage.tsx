"use client";

import { useState } from "react";
import { IMAGE_DIMENSIONS } from "../lib/media";

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  style?: React.CSSProperties;
  loading?: "eager" | "lazy";
  priority?: boolean;
  sizes?: string;
}

const SVG_DIMENSIONS: Record<string, { width: number; height: number }> = {
  "/brand/oryx-lockup.svg": { width: 646, height: 223 },
  "/brand/oryx-lockup-ivory.svg": { width: 646, height: 223 },
  "/brand/oryx-wordmark.svg": { width: 465, height: 223 },
  "/brand/oryx-wordmark-ivory.svg": { width: 465, height: 223 },
  "/brand/oryx-emblem.svg": { width: 147, height: 192 },
  "/brand/oryx-emblem-ivory.svg": { width: 147, height: 192 },
  "/brand/oryx-letterhead-template.svg": { width: 794, height: 1123 },
  "/brand/oryx-letterhead-continuation.svg": { width: 794, height: 1123 },
  "/images/links/oryx-links-qr.svg": { width: 512, height: 512 },
  "/images/partners/tangison-light.svg": { width: 2168, height: 642 },
  "/images/partners/tangison-dark.svg": { width: 2168, height: 642 },
};

/**
 * Serves pre-compressed local WebP and SVG assets directly so every image renders
 * immediately with explicit CLS-free dimensions and never hits Vercel /_next/image 402 limits.
 */
export function SafeImage({
  src,
  alt,
  className = "",
  style,
  loading = "lazy",
  priority = false,
  sizes,
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt || "Oryx Institute plate"}
        className={`flex items-center justify-center bg-[var(--paper-2)] p-6 text-center ${className}`}
        style={style}
      >
        <span className="font-serif italic text-sm text-[var(--muted)] max-w-[30ch]">
          {alt || "Oryx Polytechnic Institute"}
        </span>
      </div>
    );
  }

  const dims = IMAGE_DIMENSIONS[src];
  const svgDims = SVG_DIMENSIONS[src];
  const resolvedSrc =
    src.startsWith("/images/editorial/") && !src.includes("?")
      ? `${src}?v=20261226d`
      : src === "/images/oryx/oryx-sossusvlei-crest.webp"
      ? `${src}?v=20261226e`
      : src;

  return (
    <img
      src={resolvedSrc}
      alt={alt}
      width={svgDims?.width ?? dims?.width}
      height={svgDims?.height ?? dims?.height}
      sizes={sizes}
      className={className}
      style={style}
      loading={priority ? "eager" : loading}
      fetchPriority={priority ? "high" : undefined}
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
    />
  );
}
