"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, ChevronUp, List } from "lucide-react";
import { useRouter } from "../context/RouterContext";

interface Chapter {
  id: string;
  label: string;
}

const SHOW_AFTER_PX = 140;

export function SectionIndexNav() {
  const { fullPath, locale } = useRouter();
  const [chapters, setChapters] = useState<Chapter[]>([]);
  const [activeId, setActiveId] = useState<string>("");
  const [visible, setVisible] = useState(false);
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setOpen(false);
  }, [fullPath]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const onPointerDown = (e: PointerEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("pointerdown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open]);

  useEffect(() => {
    const main = document.getElementById("main");
    if (!main) {
      setChapters([]);
      return;
    }

    const nodes = Array.from(
      main.querySelectorAll<HTMLElement>("[data-chapter]")
    ).filter((el) => el.id && el.dataset.chapter);

    if (nodes.length < 2) {
      setChapters([]);
      return;
    }

    const nextChapters = nodes.map((el) => ({
      id: el.id,
      label: el.dataset.chapter || "",
    }));
    setChapters(nextChapters);
    setActiveId(nextChapters[0].id);

    const sync = () => {
      const y = window.scrollY || document.documentElement.scrollTop || 0;
      const shouldShow = y >= SHOW_AFTER_PX;
      setVisible((prev) => {
        if (prev && !shouldShow) setOpen(false);
        return prev === shouldShow ? prev : shouldShow;
      });

      const threshold = window.innerHeight * 0.42;
      let current = nextChapters[0].id;
      for (const node of nodes) {
        const rect = node.getBoundingClientRect();
        if (rect.top <= threshold) {
          current = node.id;
        }
      }
      setActiveId((prev) => (prev === current ? prev : current));
    };

    sync();
    window.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", sync, { passive: true });
    return () => {
      window.removeEventListener("scroll", sync);
      window.removeEventListener("resize", sync);
    };
  }, [fullPath]);

  if (chapters.length < 2) {
    return null;
  }

  const activeChapter =
    chapters.find((c) => c.id === activeId) ?? chapters[0];
  const activeIdx = chapters.findIndex((c) => c.id === activeChapter.id);

  const jumpTo = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    setOpen(false);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const headerBar = document.querySelector<HTMLElement>(".site-header");
    const headerOffset = headerBar ? headerBar.getBoundingClientRect().bottom + 16 : 84;
    const top = Math.max(
      0,
      el.getBoundingClientRect().top + window.scrollY - headerOffset
    );
    window.scrollTo({
      top,
      behavior: reduced ? "auto" : "smooth",
    });
  };

  return (
    <div
      ref={wrapRef}
      data-visible={visible ? "true" : "false"}
      aria-hidden={!visible}
      className="section-index-wrap"
      aria-label={locale === "af" ? "Afdeling-indeks" : "Page section index"}
    >
      {open && visible && (
        <div
          className="section-index-menu"
          role="menu"
          aria-label={
            locale === "af" ? "Spring na afdeling" : "Jump to section"
          }
        >
          {chapters.map((ch) => (
            <button
              key={ch.id}
              type="button"
              role="menuitem"
              aria-current={ch.id === activeChapter.id ? "location" : undefined}
              onClick={() => jumpTo(ch.id)}
              className="section-index-item"
            >
              <span className="truncate font-serif">{ch.label}</span>
              {ch.id === activeChapter.id && (
                <ArrowRight
                  className="w-3.5 h-3.5 text-[var(--maroon-ink)] shrink-0"
                  aria-hidden="true"
                />
              )}
            </button>
          ))}
        </div>
      )}

      <button
        type="button"
        tabIndex={visible ? 0 : -1}
        disabled={!visible}
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label={
          locale === "af"
            ? `Huidige afdeling: ${activeChapter.label}`
            : `Current section: ${activeChapter.label}`
        }
        className="section-index-trigger"
      >
        <List
          className="w-3.5 h-3.5 text-[var(--maroon-ink)] shrink-0"
          strokeWidth={1.75}
          aria-hidden="true"
        />
        <span className="text-sm font-medium text-[var(--ink-60)] tnum shrink-0">
          {activeIdx + 1}/{chapters.length}
        </span>
        <span className="font-serif text-sm text-[var(--ink)] max-w-[11rem] sm:max-w-[14rem] truncate">
          {activeChapter.label}
        </span>
        <ChevronUp
          className={`w-3.5 h-3.5 text-[var(--ink-60)] shrink-0 transition-transform duration-150 ${
            open ? "rotate-180" : ""
          }`}
          aria-hidden="true"
        />
      </button>
    </div>
  );
}
