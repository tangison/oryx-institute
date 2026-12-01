/**
 * Social channel marks, drawn as minimal line icons in the site's own
 * register (1.4px strokes, currentColor); icon-only links get their
 * label from the wrapping anchor's aria-label. No brand scripts, no
 * embeds, no third-party requests.
 */

export type SocialName = "Instagram" | "TikTok" | "Facebook" | "YouTube" | "LinkedIn" | "X" | "Threads" | "Pinterest";

export function SocialIcon({
  name,
  className,
}: {
  name: SocialName;
  /** Lets a prominent, accessible social link size its mark responsively. */
  className?: string;
}) {
  const common = {
    width: 20,
    height: 20,
    viewBox: "0 0 24 24",
    className,
    fill: "none" as const,
    "aria-hidden": true,
    focusable: false as const,
  };

  if (name === "Instagram") {
    return (
      <svg {...common} stroke="currentColor" strokeWidth="1.4" strokeLinecap="round">
        <rect x="3.2" y="3.2" width="17.6" height="17.6" rx="5" />
        <circle cx="12" cy="12" r="4.1" />
        <circle cx="17.1" cy="6.9" r="0.4" fill="currentColor" stroke="none" />
      </svg>
    );
  }

  if (name === "TikTok") {
    return (
      <svg {...common}>
        <path
          d="M16.7 3.1c.6 2.1 2.1 3.8 4.2 4.6v3.5a10.6 10.6 0 0 1-4.2-1.5v6.9a7.2 7.2 0 1 1-7.2-7.2c.4 0 .8 0 1.2.1V13a3.8 3.8 0 1 0 2.6 3.6V2.1h3.2c0 .3.1.7.2 1Z"
          fill="currentColor"
        />
      </svg>
    );
  }

  if (name === "Facebook") {
    return (
      <svg {...common}>
        <path
          d="M13.6 21v-7.1h2.4l.4-2.9h-2.8V9.2c0-.8.3-1.4 1.5-1.4h1.4V5.2c-.3 0-1.2-.1-2.2-.1-2.2 0-3.7 1.3-3.7 3.8v2.1H8.2v2.9h2.4V21h3z"
          fill="currentColor"
        />
      </svg>
    );
  }

  if (name === "YouTube") {
    return (
      <svg {...common} stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2.5" y="5.25" width="19" height="13.5" rx="4" />
        <path d="m10 9 5 3-5 3z" fill="currentColor" stroke="none" />
      </svg>
    );
  }

  if (name === "LinkedIn") {
    return (
      <svg {...common}>
        <path
          d="M5.1 3.6a2.4 2.4 0 1 1-.05 4.8 2.4 2.4 0 0 1 .05-4.8zM3.1 9.4h4v11.2h-4V9.4zm6.1 0h3.8v1.5h.06c.53-1 1.83-2.06 3.77-2.06 4.03 0 4.77 2.65 4.77 6.1v5.66h-4v-5.02c0-1.2-.02-2.74-1.67-2.74-1.67 0-1.92 1.3-1.92 2.65v5.11h-4V9.4z"
          fill="currentColor"
        />
      </svg>
    );
  }

  if (name === "Threads") {
    return (
      <svg {...common} fill="currentColor">
        <path d="M18.263 11.097c-.03-3.486-1.92-5.586-5.111-5.586-2.13 0-3.922.963-4.863 2.499l2.062 1.438c.535-.843 1.272-1.543 2.628-1.543 1.528 0 2.318.85 2.544 2.431a15 15 0 0 0-2.236-.173c-4.125 0-6.068 1.867-6.068 4.336s1.943 3.99 4.804 3.99c3.139 0 5.013-2.115 5.781-4.735.798.361 1.348 1.204 1.348 2.47 0 3.387-3.907 5.232-7.22 5.232-4.885 0-8.077-3.207-8.077-8.424 0-6.392 4.223-10.487 9.9-10.487 3.808 0 5.69 1.671 6.97 3.914l2.108-1.475C21.44 2.078 18.331 0 13.663 0 6.227 0 1.168 5.277 1.168 12.934c0 7 4.953 11.066 10.856 11.066 4.878 0 9.809-2.846 9.809-7.716 0-2.545-1.46-4.231-3.569-5.187m-6.33 4.855c-1.077 0-2.026-.512-2.026-1.453 0-1.483 1.822-1.934 3.606-1.934.678 0 1.34.045 1.927.173-.422 1.927-1.671 3.215-3.508 3.214Z" />
      </svg>
    );
  }

  if (name === "Pinterest") {
    return (
      <svg {...common} fill="currentColor">
        <path d="M12 2.1a9.9 9.9 0 0 0-3.61 19.12c-.09-1.63-.02-3.59.42-5.14l1.28-5.42s-.32-.64-.32-1.58c0-1.48.86-2.58 1.93-2.58.91 0 1.35.68 1.35 1.5 0 .91-.58 2.27-.88 3.54-.25 1.06.53 1.92 1.58 1.92 1.9 0 3.18-2.44 3.18-5.33 0-2.2-1.48-3.85-4.17-3.85-3.03 0-4.92 2.26-4.92 4.79 0 .87.26 1.48.66 1.95.18.21.2.3.14.55l-.22.89c-.07.28-.29.38-.53.28-1.48-.6-2.17-2.21-2.17-4.02 0-2.99 2.52-6.58 7.52-6.58 4.02 0 6.67 2.91 6.67 6.03 0 4.13-2.3 7.22-5.69 7.22-1.14 0-2.22-.62-2.59-1.32l-.7 2.75c-.47 1.71-1.38 3.42-2.22 4.75.8.24 1.65.37 2.54.37a9.9 9.9 0 0 0 0-19.8Z" />
      </svg>
    );
  }

  return (
    <svg {...common}>
      <path
        d="M18.9 2.8h3.7l-8.1 9.3 9.5 9.1h-7.4l-5.8-5.6-4.9 5.6H2.2l8.6-9.8-9.1-8.6h7.6l5.3 5.1 4.3-5.1Zm-1.3 16.7h2L8.2 4.4H6.1l11.5 15.1Z"
        fill="currentColor"
      />
    </svg>
  );
}
