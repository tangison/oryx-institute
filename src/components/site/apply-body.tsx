import { ApplyForm } from "@/components/site/apply-form";
import { site } from "@/lib/site";
import type { Lang } from "@/lib/i18n";

const copy = {
  en: {
    eyebrow: "Enquire",
    h1: "Enquire with Oryx Institute.",
    lede: "Tell the Oryx office what you want to ask about: Ventures, Research or Practice.",
    formTitle: "Start here.",
    formBody: "The form prepares an email to the Oryx office. You choose whether to send it.",
    direct: "Prefer WhatsApp?",
  },
  af: {
    eyebrow: "Enquire",
    h1: "Doen navraag by Oryx Institute.",
    lede: "Vertel die Oryx-kantoor waaroor jy wil vra: Ventures, Research of Practice.",
    formTitle: "Begin hier.",
    formBody: "Die vorm berei ’n e-pos aan die Oryx-kantoor voor. Jy kies of jy dit stuur.",
    direct: "Verkies jy WhatsApp?",
  },
} as const;

export function ApplyBody({ lang }: { lang: Lang }) {
  const t = copy[lang];

  return (
    <>
      <section className="section-lg screen-intro" data-sc-act="flow">
        <div className="shell">
          <p className="eyebrow eyebrow--ink">{t.eyebrow}</p>
          <h1 className="h-display mt-5 max-w-[17ch]">{t.h1}</h1>
          <p className="lede measure mt-6 text-soft">{t.lede}</p>
        </div>
      </section>

      <section className="section" data-sc-act="flow">
        <div className="shell grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(18rem,.65fr)]">
          <div className="panel p-7 md:p-10" data-sc-in>
            <h2 className="h-section">{t.formTitle}</h2>
            <p className="measure mt-5 text-soft">{t.formBody}</p>
            <div className="mt-8"><ApplyForm lang={lang} /></div>
          </div>
          <aside className="border-t border-rule pt-7" data-sc-in>
            <p className="eyebrow eyebrow--ink">{t.direct}</p>
            <a
              href={site.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn--quiet mt-5"
            >
              WhatsApp · {site.phoneDisplay} <span className="arr" aria-hidden="true">→</span>
            </a>
            <a href={`mailto:${site.email}`} className="link-type mt-6 block">{site.email}</a>
          </aside>
        </div>
      </section>
    </>
  );
}
