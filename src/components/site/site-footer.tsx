import Link from "next/link";
import { OryxLogo } from "@/components/site/oryx-logo";
import { chrome, langPath, type Lang } from "@/lib/i18n";
import { site } from "@/lib/site";

/** One factual footer, repeated on every site page. */
export function SiteFooter({ lang }: { lang: Lang }) {
  const t = chrome[lang];
  const primaryLinks = [
    { href: "/ventures" as const },
    { href: "/research" as const },
    { href: "/practice" as const },
    { href: "/enquire" as const },
  ];

  return (
    <footer className="site-footer" data-nosnippet>
      <div className="shell py-16 md:py-20">
        <div className="foot-grid" data-sc-in>
          <div className="foot-brand">
            <Link href={langPath(lang, "/")} className="foot-brand-link" aria-label={t.home}>
              <OryxLogo
                variant="lockup"
                tone="reverse"
                title={lang === "af" ? "Oryx Institute-logo" : "Oryx Institute logo"}
                loading="lazy"
                className="h-auto w-full max-w-none"
              />
            </Link>
            <p className="foot-place mt-6">{t.footerPlace}</p>
            <p className="mt-4 max-w-[34ch] text-sm leading-relaxed text-[var(--ivory-80)]">
              {t.footerStatus}
            </p>
          </div>

          <nav aria-label={t.footerNav} className="foot-nav-wrap">
            <ul className="foot-nav">
              {primaryLinks.map((link) => (
                <li key={link.href}>
                  <Link href={langPath(lang, link.href)} prefetch={false}>{t.navigation[link.href]}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="foot-office">
            <a href={`mailto:${site.email}`} className="foot-mail link-type">{site.email}</a>
            <p className="foot-phone">
              <a
                href={site.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="link-type whitespace-nowrap"
                aria-label={`WhatsApp Oryx Institute on ${site.phoneDisplay}`}
              >
                WhatsApp · {site.phoneDisplay}
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
