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
      className={className}
      style={style}
      loading={priority ? "eager" : loading}
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
    />
  );
}
