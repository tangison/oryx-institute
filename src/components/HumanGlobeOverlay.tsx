"use client";

interface HumanGlobeOverlayProps {
  /** Relative focal placement to center the translucent glass globe behind/around the subject */
  variant?: "portrait" | "landscape";
  className?: string;
}

/**
 * Ultra-minimalist translucent glass-globe overlay for human documentary portraits.
 * Renders a whisper-thin optical bubble sheen and gently orbiting cartographic meridian
 * rings (paused automatically under prefers-reduced-motion) without obscuring faces.
 */
export function HumanGlobeOverlay({
  variant = "portrait",
  className = "",
}: HumanGlobeOverlayProps) {
  return (
    <div
      className={`globe-aura ${variant === "landscape" ? "globe-aura--landscape" : "globe-aura--portrait"} ${className}`}
      aria-hidden="true"
    >
      <div className="globe-aura-sphere">
        <svg
          className="globe-aura-meridians"
          viewBox="0 0 200 200"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle
            cx="100"
            cy="100"
            r="94"
            stroke="currentColor"
            strokeWidth="0.65"
            strokeOpacity="0.48"
          />
          <ellipse
            cx="100"
            cy="100"
            rx="94"
            ry="34"
            stroke="currentColor"
            strokeWidth="0.55"
            strokeOpacity="0.34"
            strokeDasharray="3 4"
          />
          <ellipse
            cx="100"
            cy="100"
            rx="42"
            ry="94"
            stroke="currentColor"
            strokeWidth="0.55"
            strokeOpacity="0.3"
          />
          <circle
            cx="166"
            cy="34"
            r="2.4"
            fill="#d9a176"
            fillOpacity="0.88"
          />
        </svg>
        <div className="globe-aura-specular" />
      </div>
    </div>
  );
}
