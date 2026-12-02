import Link from "next/link";
import { OryxLogo } from "@/components/site/oryx-logo";
import { MenuBehaviour } from "@/components/site/menu-behaviour";
import { MenuLang } from "@/components/site/menu-lang";
import { chrome, langPath, type Lang } from "@/lib/i18n";
import { site } from "@/lib/site";

/** The whole primary navigation is deliberately four links. */
export function SiteHeader({ lang }: { lang: Lang }) {
  const t = chrome[lang];
  const primaryLinks = [
    { href: "/ventures" as const },
    { href: "/research" as const },
    { href: "/practice" as const },
    { href: "/enquire" as const },
  ];

  return (
    <header className="site-header" data-nosnippet>
      <input
        type="checkbox"
        id="site-menu-toggle"
        className="menu-toggle sr-only"
        aria-controls="site-menu-panel"
      />

      <div className="header-bar">
        <Link
          href={langPath(lang, "/")}
          aria-label={t.home}
          className="flex shrink-0 items-center"
        >
          <span className="site-header__logo site-header__logo--brand">
            <OryxLogo
              variant="lockup"
              tone="brand"
              title={lang === "af" ? "Oryx Institute-logo" : "Oryx Institute logo"}
              className="h-[2rem] w-auto min-[48rem]:h-[2.25rem]"
            />
          </span>
          <span className="site-header__logo site-header__logo--reverse">
            <OryxLogo
              variant="lockup"
              tone="reverse"
              title={lang === "af" ? "Oryx Institute-logo" : "Oryx Institute logo"}
              className="h-[2rem] w-auto min-[48rem]:h-[2.25rem]"
            />
          </span>
        </Link>

        <nav aria-label={t.primaryNav} className="nav-links">
          <ul className="flex items-center gap-9">
            {primaryLinks.map((link) => (
              <li key={link.href}>
                <Link href={langPath(lang, link.href)} className="nav-link">
                  {t.navigation[link.href]}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="header-tools">
          <label htmlFor="site-menu-toggle" className="menu-summary">
            <span className="menu-lines" aria-hidden="true"><i /><i /></span>
            <span className="menu-word menu-word--open">{t.menu}</span>
            <span className="menu-word menu-word--close">{t.close}</span>
          </label>
        </div>
      </div>

      <div className="menu-panel" id="site-menu-panel" aria-label={t.siteMenu}>
        <div className="menu-inner">
          <nav aria-label={t.primaryNav} className="menu-primary">
            <ul>
              {primaryLinks.map((link, index) => (
                <li key={link.href} style={{ "--i": index } as React.CSSProperties}>
                  <Link href={langPath(lang, link.href)} data-menu-first={index === 0 ? "" : undefined}>
                    <span className="menu-link-text">{t.navigation[link.href]}</span>
                    <span className="menu-arr" aria-hidden="true">→</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <MenuLang lang={lang} />
          <div className="menu-meta">
            <a href={`mailto:${site.email}`} className="menu-mail">{site.email}</a>
          </div>
        </div>
      </div>
      <MenuBehaviour />
    </header>
  );
}
