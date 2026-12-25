"use client";

import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter as useNextRouter } from "next/navigation";
import { parseRoute, toLocalePath, type Locale } from "../lib/router";

export type TransitionPhase = "idle" | "prepare" | "enter" | "hold" | "exit";

interface RouterContextValue {
  fullPath: string;
  basePath: string;
  locale: Locale;
  transitionPhase: TransitionPhase;
  navigate: (href: string) => void;
  switchLocale: (targetLocale: Locale) => void;
}

const RouterContext = createContext<RouterContextValue | null>(null);

const ENTER_DURATION_MS = 300;
const HOLD_MIN_MS = 140;
const NAV_SAFETY_MS = 750;
const EXIT_DURATION_MS = 360;

function normalizePath(path: string): string {
  if (!path || path === "/") return "/";
  return path.endsWith("/") && path.length > 1 ? path.slice(0, -1) : path;
}

function scrollToElementWithOffset(el: HTMLElement) {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const headerBar = document.querySelector<HTMLElement>(".header-bar");
  const headerOffset = headerBar ? headerBar.getBoundingClientRect().bottom + 20 : 96;
  const top = Math.max(0, el.getBoundingClientRect().top + window.scrollY - headerOffset);
  window.scrollTo({
    top,
    behavior: reduced ? "auto" : "smooth",
  });
}

export function RouterProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() || "/";
  const nextRouter = useNextRouter();

  const parsed = parseRoute(pathname);
  const [transitionPhase, setTransitionPhase] = useState<TransitionPhase>("idle");

  const phaseRef = useRef<TransitionPhase>("idle");
  const timersRef = useRef<number[]>([]);
  const rafRef = useRef<number | null>(null);
  const navHashTimerRef = useRef<number | null>(null);
  const pendingTargetRef = useRef<{
    path: string;
    hashPart?: string;
    pushedAt: number;
    exiting: boolean;
  } | null>(null);

  const setPhase = useCallback((next: TransitionPhase) => {
    phaseRef.current = next;
    setTransitionPhase(next);
  }, []);

  const clearTransitionTimers = useCallback(() => {
    for (const id of timersRef.current) {
      window.clearTimeout(id);
    }
    timersRef.current = [];
    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  }, []);

  const scheduleTimeout = useCallback((fn: () => void, ms: number) => {
    const id = window.setTimeout(() => {
      timersRef.current = timersRef.current.filter((t) => t !== id);
      fn();
    }, ms);
    timersRef.current.push(id);
    return id;
  }, []);

  const beginExit = useCallback(
    (hashPart?: string) => {
      const pending = pendingTargetRef.current;
      if (pending?.exiting) return;
      if (pending) {
        pending.exiting = true;
      }

      if (hashPart) {
        if (navHashTimerRef.current !== null) {
          window.clearTimeout(navHashTimerRef.current);
        }
        navHashTimerRef.current = window.setTimeout(() => {
          navHashTimerRef.current = null;
          const el = document.getElementById(hashPart);
          if (el) {
            scrollToElementWithOffset(el);
          }
        }, 120);
      }

      setPhase("exit");
      scheduleTimeout(() => {
        pendingTargetRef.current = null;
        setPhase("idle");
      }, EXIT_DURATION_MS + 20);
    },
    [scheduleTimeout, setPhase]
  );

  useEffect(() => {
    document.documentElement.lang = parsed.locale;
  }, [parsed.locale]);

  // Trigger exit once Next.js commits the new route while curtain is held
  useEffect(() => {
    const pending = pendingTargetRef.current;
    if (!pending || pending.exiting) return;
    if (phaseRef.current !== "hold") return;

    const currentNormalized = normalizePath(pathname);
    if (currentNormalized === pending.path) {
      const elapsed = Date.now() - pending.pushedAt;
      const wait = Math.max(0, HOLD_MIN_MS - elapsed);
      scheduleTimeout(() => beginExit(pending.hashPart), wait);
    }
  }, [pathname, beginExit, scheduleTimeout]);

  // Handle initial or post-navigation hash anchors cleanly
  useEffect(() => {
    const hash = typeof window !== "undefined" ? window.location.hash.slice(1) : "";
    if (hash) {
      const timer = window.setTimeout(() => {
        const target = document.getElementById(hash);
        if (target) {
          scrollToElementWithOffset(target);
        }
      }, 100);
      return () => window.clearTimeout(timer);
    }
  }, [pathname]);

  useEffect(() => {
    return () => {
      clearTransitionTimers();
      if (navHashTimerRef.current !== null) {
        window.clearTimeout(navHashTimerRef.current);
      }
    };
  }, [clearTransitionTimers]);

  const navigate = useCallback(
    (href: string) => {
      if (!href) return;
      if (href.startsWith("http") || href.startsWith("mailto:") || href.startsWith("tel:")) {
        window.location.href = href;
        return;
      }

      if (href.startsWith("#")) {
        const id = href.slice(1);
        const target = document.getElementById(id);
        if (target) {
          scrollToElementWithOffset(target);
        }
        return;
      }

      const [pathAndQuery, hashPart] = href.split("#");
      const [rawPath] = pathAndQuery.split("?");
      const targetPath = normalizePath(rawPath || "/");
      const currentPath = normalizePath(pathname);
      const targetUrl = pathAndQuery + (hashPart ? `#${hashPart}` : "");

      // Same route with hash anchor: scroll without full curtain wipe
      if (targetPath === currentPath && hashPart) {
        const el = document.getElementById(hashPart);
        if (el) {
          scrollToElementWithOffset(el);
        }
        return;
      }

      // Same route without query/hash change: avoid redundant wipe
      if (targetPath === currentPath && !pathAndQuery.includes("?")) {
        return;
      }

      const reduced =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      if (reduced) {
        nextRouter.push(targetUrl, { scroll: !hashPart });
        if (hashPart) {
          if (navHashTimerRef.current !== null) {
            window.clearTimeout(navHashTimerRef.current);
          }
          navHashTimerRef.current = window.setTimeout(() => {
            navHashTimerRef.current = null;
            const el = document.getElementById(hashPart);
            if (el) {
              scrollToElementWithOffset(el);
            }
          }, 160);
        }
        return;
      }

      clearTransitionTimers();
      pendingTargetRef.current = {
        path: targetPath,
        hashPart,
        pushedAt: 0,
        exiting: false,
      };

      // Snap curtain offscreen right without transition, then animate right -> center
      setPhase("prepare");
      rafRef.current = window.requestAnimationFrame(() => {
        rafRef.current = window.requestAnimationFrame(() => {
          rafRef.current = null;
          setPhase("enter");

          scheduleTimeout(() => {
            const pending = pendingTargetRef.current;
            if (!pending) return;
            pending.pushedAt = Date.now();
            setPhase("hold");
            nextRouter.push(targetUrl, { scroll: !hashPart });

            // Safety exit in case route takes unusually long or resolves to same path
            scheduleTimeout(() => {
              beginExit(pending.hashPart);
            }, NAV_SAFETY_MS);
          }, ENTER_DURATION_MS);
        });
      });
    },
    [beginExit, clearTransitionTimers, nextRouter, pathname, scheduleTimeout, setPhase]
  );

  const switchLocale = useCallback(
    (targetLocale: Locale) => {
      const targetPath = toLocalePath(parsed.fullPath, targetLocale);
      const search = typeof window !== "undefined" ? window.location.search : "";
      navigate(targetPath + search);
    },
    [navigate, parsed.fullPath]
  );

  return (
    <RouterContext.Provider
      value={{
        fullPath: parsed.fullPath,
        basePath: parsed.basePath,
        locale: parsed.locale,
        transitionPhase,
        navigate,
        switchLocale,
      }}
    >
      {children}
    </RouterContext.Provider>
  );
}

export function useRouter(): RouterContextValue {
  const ctx = useContext(RouterContext);
  if (!ctx) {
    throw new Error("useRouter must be used within a RouterProvider");
  }
  return ctx;
}

interface AppLinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  prefetch?: boolean;
}

export function AppLink({ href, prefetch = false, onClick, target, download, ...rest }: AppLinkProps) {
  const { navigate } = useRouter();
  const isExternal =
    href.startsWith("http://") ||
    href.startsWith("https://") ||
    href.startsWith("mailto:") ||
    href.startsWith("tel:");

  if (isExternal) {
    return (
      <a
        href={href}
        onClick={onClick}
        target={target ?? (href.startsWith("http") ? "_blank" : undefined)}
        rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
        download={download}
        {...rest}
      />
    );
  }

  if (href.startsWith("#")) {
    return (
      <a
        href={href}
        target={target}
        download={download}
        onClick={(e) => {
          if (onClick) onClick(e);
          if (e.defaultPrevented) return;
          const el = document.getElementById(href.slice(1));
          if (el) {
            e.preventDefault();
            scrollToElementWithOffset(el);
          }
        }}
        {...rest}
      />
    );
  }

  return (
    <Link
      href={href}
      prefetch={prefetch}
      target={target}
      download={download}
      onClick={(e) => {
        if (onClick) onClick(e);
        if (
          e.defaultPrevented ||
          e.button !== 0 ||
          e.metaKey ||
          e.ctrlKey ||
          e.shiftKey ||
          e.altKey ||
          target === "_blank" ||
          download !== undefined
        ) {
          return;
        }
        e.preventDefault();
        navigate(href);
      }}
      {...rest}
    />
  );
}
