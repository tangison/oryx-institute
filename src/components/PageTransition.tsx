"use client";

import { useRouter } from "../context/RouterContext";

export function PageTransition() {
  const { transitionPhase } = useRouter();

  return (
    <div
      className="page-transition-curtain"
      data-phase={transitionPhase}
      aria-hidden="true"
    >
      <div className="page-transition-vignette" />
      <img
        src="/brand/oryx-emblem-ivory.svg"
        alt=""
        width={110}
        height={144}
        className="page-transition-mark"
        draggable={false}
      />
    </div>
  );
}
