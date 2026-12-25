"use client";

import { ArrowRight } from "lucide-react";
import { AppLink } from "../context/RouterContext";
import { SafeImage } from "./SafeImage";

interface EditorialBandPlateProps {
  src: string;
  alt: string;
  objectPosition?: string;
  kicker?: string;
  headline: string;
  ctaLabel: string;
  ctaHref: string;
  className?: string;
}

/**
 * Full-bleed editorial portrait/scene overlaid with a translucent horizontal deep-maroon band
 * carrying crisp ivory display type and a single borderless action control.
 */
export function EditorialBandPlate({
  src,
  alt,
  objectPosition = "50% 20%",
  kicker,
  headline,
  ctaLabel,
  ctaHref,
  className = "",
}: EditorialBandPlateProps) {
  return (
    <figure className={`editorial-band-plate ${className}`}>
      <SafeImage
        src={src}
        alt={alt}
        className="editorial-band-img w-full h-full object-cover"
        style={{ objectPosition }}
        sizes="(max-width: 1024px) 100vw, 1320px"
      />
      <div className="editorial-band-strip">
        <figcaption className="editorial-band-content">
          <div className="max-w-xl grid gap-3">
            {kicker ? (
              <span className="editorial-band-kicker">{kicker}</span>
            ) : null}
            <h3 className="editorial-band-headline">{headline}</h3>
            <div className="pt-2">
              <AppLink href={ctaHref} className="btn editorial-band-btn">
                <span>{ctaLabel}</span>
                <ArrowRight
                  className="btn-arr w-4 h-4"
                  strokeWidth={2}
                  aria-hidden="true"
                />
              </AppLink>
            </div>
          </div>
        </figcaption>
      </div>
    </figure>
  );
}
