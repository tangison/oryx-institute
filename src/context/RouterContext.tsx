"use client";

import React, { createContext, useCallback, useContext, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname, useRouter as useNextRouter, useSearchParams } from "next/navigation";
import { parseRoute, toLocalePath, type Locale } from "../lib/router";

interface RouterContextValue {
  fullPath: string;
  basePath: string;
  search: string;
  locale: Locale;
  navigate: (href: string) => void;
  switchLocale: (targetLocale: Locale) => void;
}

const RouterContext = createContext<RouterContextValue | null>(null);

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
  const searchParams = useSearchParams();
  const nextRouter = useNextRouter();

  const searchStr = searchParams ? searchParams.toString() : "";
  const search = searchStr ? `?${searchStr}` : "";

  const parsed = parseRoute(pathname);

  useEffect(() => {
    document.documentElement.lang = parsed.locale;
  }, [parsed.locale]);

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

  const navHashTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (navHashTimerRef.current !== null) {
        window.clearTimeout(navHashTimerRef.current);
      }
    };
  }, []);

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
      const targetUrl = pathAndQuery + (hashPart ? `#${hashPart}` : "");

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
    },
    [nextRouter]
  );

  const switchLocale = useCallback(
    (targetLocale: Locale) => {
      const targetPath = toLocalePath(parsed.fullPath, targetLocale);
      navigate(targetPath + search);
    },
    [navigate, parsed.fullPath, search]
  );

  return (
    <RouterContext.Provider
      value={{
        fullPath: parsed.fullPath,
        basePath: parsed.basePath,
        search,
        locale: parsed.locale,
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
}

export function AppLink({ href, onClick, children, ...rest }: AppLinkProps) {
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
        {...(href.startsWith("http")
          ? { target: "_blank", rel: "noopener noreferrer" }
          : {})}
        {...rest}
      >
        {children}
      </a>
    );
  }

  if (href.startsWith("#")) {
    return (
      <a
        href={href}
        onClick={(e) => {
          if (onClick) onClick(e);
          if (e.defaultPrevented) return;
          const target = document.getElementById(href.slice(1));
          if (target) {
            e.preventDefault();
            scrollToElementWithOffset(target);
          }
        }}
        {...rest}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} onClick={onClick} {...rest}>
      {children}
    </Link>
  );
}
