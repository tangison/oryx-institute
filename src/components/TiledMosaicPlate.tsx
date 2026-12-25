"use client";

import { HumanGlobeOverlay } from "./HumanGlobeOverlay";
import { SafeImage } from "./SafeImage";

export interface MosaicTile {
  src: string;
  objectPosition?: string;
}

interface TiledMosaicPlateProps {
  /** Primary focal photograph rendered in crisp, rich full natural colour */
  focalSrc: string;
  focalAlt: string;
  focalPosition?: string;
  /** Companion architectural/fieldwork tiles rendered subtly desaturated behind the maroon band */
  tiles: [MosaicTile, MosaicTile];
  /**
   * - "center-founder": 3-column mosaic where the middle column pops crisp in full colour
   *   between two muted 2-row tiled flanks sliced by the horizontal deep-maroon band.
   * - "right-focal": 3-column mosaic where the right column bursts in full colour
   *   beside four softly muted tiles sliced by the horizontal deep-maroon band.
   */
  variant?: "center-founder" | "right-focal";
  /** Gutter surface matches surrounding section ("paper" | "paper2" | "ink") */
  surface?: "paper" | "paper2" | "ink";
  className?: string;
  priority?: boolean;
  /** Optional translucent glass-globe aura gently orbiting human focal portraits */
  globeAura?: boolean;
}

/**
 * Editorial 3x2 tiled photo mosaic inspired by classic African institutional photography:
 * crisp paper gutters, selective desaturation on supporting context tiles, a translucent
 * horizontal deep-maroon band unifying the composition, and one sharp full-colour focal subject.
 */
export function TiledMosaicPlate({
  focalSrc,
  focalAlt,
  focalPosition = "50% 18%",
  tiles,
  variant = "center-founder",
  surface = "paper",
  className = "",
  priority = false,
  globeAura = true,
}: TiledMosaicPlateProps) {
  const gutterClass =
    surface === "ink"
      ? "editorial-mosaic--ink"
      : surface === "paper2"
        ? "editorial-mosaic--paper2"
        : "editorial-mosaic--paper";

  const [leftTile, rightTile] = tiles;

  if (variant === "right-focal") {
    return (
      <figure
        className={`editorial-mosaic editorial-mosaic--right ${gutterClass} ${className}`}
      >
        <div className="editorial-mosaic-flank editorial-mosaic-flank--left">
          <div className="editorial-mosaic-cell">
            <SafeImage
              src={leftTile.src}
              alt=""
              className="w-full h-full object-cover editorial-mosaic-muted"
              style={{ objectPosition: leftTile.objectPosition ?? "center" }}
              loading={priority ? "eager" : "lazy"}
              sizes="(max-width: 768px) 34vw, 20vw"
            />
          </div>
          <div className="editorial-mosaic-cell">
            <SafeImage
              src={rightTile.src}
              alt=""
              className="w-full h-full object-cover editorial-mosaic-muted-soft"
              style={{ objectPosition: rightTile.objectPosition ?? "center" }}
              loading={priority ? "eager" : "lazy"}
              sizes="(max-width: 768px) 34vw, 20vw"
            />
          </div>
          <div className="editorial-mosaic-cell">
            <SafeImage
              src={rightTile.src}
              alt=""
              className="w-full h-full object-cover editorial-mosaic-muted-soft"
              style={{ objectPosition: rightTile.objectPosition ?? "25% 75%" }}
              loading={priority ? "eager" : "lazy"}
              sizes="(max-width: 768px) 34vw, 20vw"
            />
          </div>
          <div className="editorial-mosaic-cell">
            <SafeImage
              src={leftTile.src}
              alt=""
              className="w-full h-full object-cover editorial-mosaic-muted"
              style={{ objectPosition: leftTile.objectPosition ?? "75% 70%" }}
              loading={priority ? "eager" : "lazy"}
              sizes="(max-width: 768px) 34vw, 20vw"
            />
          </div>
          <div className="editorial-mosaic-band" aria-hidden="true" />
        </div>

        <div className="editorial-mosaic-focal">
          <SafeImage
            src={focalSrc}
            alt={focalAlt}
            className="w-full h-full object-cover"
            style={{ objectPosition: focalPosition }}
            loading={priority ? "eager" : "lazy"}
            priority={priority}
            sizes="(max-width: 768px) 90vw, 50vw"
          />
          {globeAura && <HumanGlobeOverlay variant="portrait" />}
        </div>
      </figure>
    );
  }

  return (
    <figure
      className={`editorial-mosaic editorial-mosaic--center ${gutterClass} ${className}`}
    >
      {/* Left desaturated flank split vertically */}
      <div className="editorial-mosaic-col">
        <div className="editorial-mosaic-cell">
          <SafeImage
            src={leftTile.src}
            alt=""
            className="w-full h-full object-cover editorial-mosaic-muted"
            style={{ objectPosition: leftTile.objectPosition ?? "35% 30%" }}
            loading={priority ? "eager" : "lazy"}
            sizes="(max-width: 768px) 30vw, 18vw"
          />
        </div>
        <div className="editorial-mosaic-cell">
          <SafeImage
            src={rightTile.src}
            alt=""
            className="w-full h-full object-cover editorial-mosaic-muted-soft"
            style={{ objectPosition: rightTile.objectPosition ?? "35% 75%" }}
            loading={priority ? "eager" : "lazy"}
            sizes="(max-width: 768px) 30vw, 18vw"
          />
        </div>
        <div className="editorial-mosaic-band" aria-hidden="true" />
      </div>

      {/* Crisp full-colour focal centre column */}
      <div className="editorial-mosaic-focal">
        <SafeImage
          src={focalSrc}
          alt={focalAlt}
          className="w-full h-full object-cover"
          style={{ objectPosition: focalPosition }}
          loading={priority ? "eager" : "lazy"}
          priority={priority}
          sizes="(max-width: 768px) 100vw, 60vw"
        />
        {globeAura && <HumanGlobeOverlay variant="portrait" />}
      </div>

      {/* Right desaturated flank split vertically */}
      <div className="editorial-mosaic-col">
        <div className="editorial-mosaic-cell">
          <SafeImage
            src={rightTile.src}
            alt=""
            className="w-full h-full object-cover editorial-mosaic-muted-soft"
            style={{ objectPosition: rightTile.objectPosition ?? "65% 25%" }}
            loading={priority ? "eager" : "lazy"}
            sizes="(max-width: 768px) 30vw, 18vw"
          />
        </div>
        <div className="editorial-mosaic-cell">
          <SafeImage
            src={leftTile.src}
            alt=""
            className="w-full h-full object-cover editorial-mosaic-muted"
            style={{ objectPosition: leftTile.objectPosition ?? "65% 75%" }}
            loading={priority ? "eager" : "lazy"}
            sizes="(max-width: 768px) 30vw, 18vw"
          />
        </div>
        <div className="editorial-mosaic-band" aria-hidden="true" />
      </div>
    </figure>
  );
}
