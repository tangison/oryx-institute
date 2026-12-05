"use client";

import { useState } from "react";

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  style?: React.CSSProperties;
  loading?: "eager" | "lazy";
}

export function SafeImage({
  src,
  alt,
  className = "",
  style,
  loading = "eager",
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

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      style={style}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
    />
  );
}
