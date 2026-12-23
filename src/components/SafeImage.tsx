"use client";

import Image from "next/image";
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

export function SafeImage({
  src,
  alt,
  className = "",
  style,
  loading = "lazy",
  priority = false,
  sizes = "(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw",
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt || "Oryx Institute plate"}
        className={`flex items-center justify-center bg-[var(--paper-2)] border border-[var(--rule)] p-6 text-center ${className}`}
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
  const isSvg = src.endsWith(".svg");

  if (dims && !isSvg) {
    return (
      <Image
        src={src}
        alt={alt}
        width={dims.width}
        height={dims.height}
        sizes={sizes}
        quality={82}
        priority={priority}
        loading={priority ? undefined : loading}
        decoding="async"
        className={className}
        style={style}
        onError={() => setFailed(true)}
      />
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      width={svgDims?.width ?? dims?.width}
      height={svgDims?.height ?? dims?.height}
      className={className}
      style={style}
      loading={priority ? "eager" : loading}
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
    />
  );
}
