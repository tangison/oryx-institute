"use client";

import { useEffect, useState } from "react";
import { Check, Copy, Download, Printer } from "lucide-react";
import { PageHead } from "../components/PageHead";
import { SafeImage } from "../components/SafeImage";
import { useRouter } from "../context/RouterContext";
import {
  APPROVED_LINES,
  BRAND_DOWNLOADS,
  BRAND_SPECIMENS,
  BRAND_SWATCHES,
  EDITORIAL_SWATCHES,
  OFFICE_CONTACT,
} from "../data/site";
import { ScrollTrigger } from "../lib/gsap";
import { STORY_MEDIA } from "../lib/media";

const CSS_TOKENS_SNIPPET = `:root {
  --oryx-ink: #181713;
  --oryx-maroon: #71111f;
  --oryx-cream: #f7f3eb;
  --oryx-ivory: #fff8ee;
  --oryx-terracotta: #b5533a;
  --oryx-sand: #d8c6a8;
  --oryx-font-display: "Radley", "Noto Serif SC", Georgia, serif;
  --oryx-font-body: "Plus Jakarta Sans", "Helvetica Neue", Arial, sans-serif;
  --oryx-shell-max: 78rem;
}`;

const LETTERHEAD_HTML_TEMPLATE = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <title>Oryx Polytechnic Institute Letterhead</title>
  <style>
    @page { size: A4; margin: 24mm 22mm; }
    body { font-family: "Plus Jakarta Sans", "Helvetica Neue", Arial, sans-serif; color: #181713; margin: 0; padding: 24mm 22mm; max-width: 210mm; }
    header { display: flex; justify-content: space-between; align-items: flex-start; border-bottom: 1px solid #d8c6a8; padding-bottom: 12mm; margin-bottom: 14mm; }
    .wordmark { font-family: "Radley", Georgia, serif; font-size: 16pt; letter-spacing: 0.04em; color: #181713; }
    .wordmark span { color: #71111f; }
    .shield { width: 14mm; height: auto; }
    main { min-height: 170mm; font-size: 10.5pt; line-height: 1.65; }
    .date { color: #52525b; margin-bottom: 10mm; }
    footer { border-top: 1px solid #d8c6a8; padding-top: 6mm; font-size: 8.5pt; color: #52525b; display: flex; justify-content: space-between; gap: 8mm; }
  </style>
</head>
<body>
  <header>
    <div class="wordmark">ORYX <span>理工</span> INSTITUTE</div>
    <img class="shield" src="https://oryxinstitute.org/brand/oryx-emblem.svg" alt="Oryx shield" />
  </header>
  <main>
    <p class="date">[Date]</p>
    <p>[Recipient name]<br />[Organisation]<br />[Address or city]</p>
    <p><strong>Subject: [Subject line]</strong></p>
    <p>Dear [Recipient],</p>
    <p>[Body text stays direct, factual and concise. Cite sources where figures appear.]</p>
    <p>Yours faithfully,<br /><br /><strong>[Sender name]</strong><br />Oryx Polytechnic Institute</p>
  </main>
  <footer>
    <span>Oryx Polytechnic Institute, trading as Oryx Institute</span>
    <span>info@oryxinstitute.org | +264 83 676 4338 | Windhoek, Namibia</span>
  </footer>
</body>
</html>`;

export function BrandPage() {
  const { locale } = useRouter();
  const af = locale === "af";
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [activePlateIndex, setActivePlateIndex] = useState(0);

  const copyValue = (id: string, value: string) => {
    let syncCopied = false;
    const area = document.createElement("textarea");
    area.value = value;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.top = "0";
    area.style.left = "0";
    area.style.opacity = "0";
    area.style.pointerEvents = "none";
    document.body.appendChild(area);
    area.focus({ preventScroll: true });
    area.select();
    try {
      syncCopied = document.execCommand("copy");
    } catch {
      syncCopied = false;
    } finally {
      document.body.removeChild(area);
    }

    const markCopied = () => {
      setCopiedId(id);
      window.setTimeout(
        () => setCopiedId((curr) => (curr === id ? null : curr)),
        2000
      );
    };

    if (syncCopied) {
      markCopied();
    }

    if (navigator.clipboard?.writeText) {
      void navigator.clipboard
        .writeText(value)
        .then(() => {
          if (!syncCopied) markCopied();
        })
        .catch(() => {
          // Clipboard write blocked in sandboxed frame; execCommand fallback handled above
        });
    }
  };

  useEffect(() => {
    requestAnimationFrame(() => ScrollTrigger.refresh());
  }, [activePlateIndex]);

  const printPlates = [
    {
      title: af ? "Briefhoof" : "Letterhead",
      src: STORY_MEDIA.brandLetterhead,
      alt: af
        ? "Amptelike Oryx-briefhoof met maroenseël langs 'n Damara-geologiese kaart, rooi Namibduine en magneetbandrekenaar op salieruitjespapier"
        : "Official Oryx letterhead stamped with a maroon wax seal beside a Damara geological map, red Namib dunes and magnetic tape computers on sage ledger paper",
      label: af
        ? "Briefhoof, info@oryxinstitute.org, 083 676 4338"
        : "Letterhead, info@oryxinstitute.org, 083 676 4338",
    },
    {
      title: af ? "Korrespondensie" : "Correspondence set",
      src: STORY_MEDIA.correspondenceTray,
      alt: af
        ? "Vintage tegnikus wat skakelbordkabels nagaan langs Kolmanskop se sanddeur, Welwitschia-plant en 'n maroen Oryx-wasseël"
        : "Vintage serviceman wiring a terminal switchboard beside Kolmanskop's sand-drifted doorway, a Welwitschia mirabilis print and the maroon Oryx wax seal",
      label: af
        ? "Kolmanskop-briefstel met tegnikus en Oryx-wasseël"
        : "Kolmanskop archival stationery folio with vintage serviceman and Oryx wax seal",
    },
    {
      title: af ? "Notakaart" : "Notecard",
      src: STORY_MEDIA.brandNotecard,
      alt: af
        ? "Oryx-notakaarte in ivoor en maroen bo geskeurde Sossusvlei-duine, Dooievlei-bome, en seruleum- en sage-risograafskywe"
        : "Cream and maroon Oryx folded notecards layered over Sossusvlei Namib dunes, Dead Vlei acacias and colourful risograph discs",
      label: af
        ? "Gevoude notakaarte oor Sossusvlei-papiercollage en die Oryx-skild"
        : "Folded notecards across Sossusvlei dune collage paper and the Oryx shield",
    },
    {
      title: af ? "Ateljee-uitgawe" : "Studio monograph",
      src: STORY_MEDIA.studioNamingCollage,
      alt: af
        ? "Damara-geologiese kaart en magneetbandrekenaars langs 'n tegnikus met vakuumbuise en die Oryx-handelsmerkplaat"
        : "Damara strata map and reel-to-reel computers paired with a vintage vacuum-tube serviceman and the ORYX Polytechnic wordmark card",
      label: af
        ? "Redaksionele naamgewing- en ateljeeplaat saam met studio.tangison.com"
        : "Editorial naming and hardware study alongside studio.tangison.com",
    },
    {
      title: af ? "Reken & ontwerp" : "Compute & craft",
      src: STORY_MEDIA.intelligenceComputeCollage,
      alt: af
        ? "Intelligensie- en rekenaarstelsel-collage in okerskakering, houtskool en argiefroosters"
        : "Applied compute and geometry study in ochre, charcoal ink and ledger grids",
      label: af
        ? "Tegniese reeksplaat met verenigde ateljeekleurtemperatuur"
        : "Applied technology monograph plate calibrated to the studio palette",
    },
  ];

  const activePlate = printPlates[activePlateIndex] ?? printPlates[0];

  return (
    <div>
      <PageHead
        title={af ? "Die handelsmerkregister." : "The brand register."}
        standfirst={
          af
            ? "Elke gedrukte stuk, insluitend die briefhoof en die notakaart, hou een register. Hierdie bladsy dokumenteer die merke, die kleurkodes, die stem en die aflaaibare lêers."
            : "Every printed piece, including the letterhead and the notecard, keeps one register. This page documents the marks, the colour codes, the voice and the downloadable files."
        }
      />

      {/* Full-width lockup specimen */}
      <section className="on-paper section-sm">
        <div className="shell">
          <div className="bg-[var(--terracotta)] p-12 md:p-20 flex items-center justify-center rounded-[var(--radius-md)]">
            <SafeImage
              src="/brand/oryx-lockup-ivory.svg"
              alt="The Oryx Institute lockup"
              className="w-full max-w-md h-auto"
              loading="eager"
            />
          </div>
        </div>
      </section>

      {/* Assets and downloads */}
      <section
        id="brand-assets"
        data-chapter={af ? "Bates en aflaaie" : "Assets and downloads"}
        className="on-paper-2 section-lg"
      >
        <div className="shell grid gap-10">
          <div className="max-w-2xl">
            <h2 className="h-section mb-3">
              {af ? "Bates en aflaaie" : "Assets and downloads"}
            </h2>
            <p className="text-[var(--ink)] leading-relaxed">
              {af
                ? "Die merke word as vektorlêers verskaf. Laai die lêer af of kopieer die direkte batesskakel."
                : "The marks are supplied as vector files alongside the A4 letterhead template and PNG screen pack. Download the file or copy its asset path."}
            </p>
          </div>

          <div className="dl-grid" data-reveal>
            {BRAND_DOWNLOADS.map((item) => {
              const copyKey = `asset-${item.href}`;
              const isCopied = copiedId === copyKey;
              return (
                <div key={item.name} className="dl-card">
                  <a
                    href={item.href}
                    download
                    className={`dl-preview ${
                      item.dark ? "dl-preview--ink" : ""
                    }`}
                    aria-label={
                      af ? `Laai ${item.name} af` : `Download ${item.name}`
                    }
                  >
                    <SafeImage
                      src={item.previewSrc}
                      alt={item.name}
                      className={
                        item.tall
                          ? "h-16 w-auto object-contain"
                          : "max-h-16 max-w-[72%] w-auto object-contain"
                      }
                    />
                  </a>
                  <p className="dl-name">{item.name}</p>
                  <p className="dl-note">{item.note}</p>
                  <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
                    <a
                      href={item.href}
                      download
                      className="btn btn--sm inline-flex items-center gap-1.5"
                    >
                      <Download className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{af ? "Laai af" : "Download"}</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => void copyValue(copyKey, item.href)}
                      className="btn btn--outline btn--sm inline-flex items-center gap-1.5"
                    >
                      {isCopied ? (
                        <Check className="w-3.5 h-3.5" aria-hidden="true" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      )}
                      <span>
                        {isCopied
                          ? af
                            ? "Pad gekopieer"
                            : "Copied path"
                          : af
                          ? "Kopieer pad"
                          : "Copy path"}
                      </span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          <p className="text-[var(--ink)] text-sm">
            {af
              ? "Borduurwerklêers, naambordvektore, medehandelsmerksjablone en die bewerkbare riglyne-dokument word op versoek uitgereik. "
              : "Embroidery files, signage vectors, co-branding templates and the editable guidelines document are issued on request. Please "}
            <a href={`mailto:${OFFICE_CONTACT.email}`} className="link-type">
              {af ? "Skryf aan die kantoor" : "write to the office"}
            </a>
            .
          </p>
        </div>
      </section>

      {/* The wordmark */}
      <section
        id="brand-wordmark"
        data-chapter={af ? "Die woordmerk" : "The wordmark"}
        className="on-paper section-lg"
      >
        <div className="shell grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] items-center">
          <div className="panel bg-[var(--specimen-paper)] p-12 md:p-16 flex items-center justify-center">
            <SafeImage
              src="/brand/oryx-lockup.svg"
              alt="The Oryx Institute lockup showing ORYX, 理工, INSTITUTE, and the shield"
              className="w-full max-w-sm h-auto"
            />
          </div>
          <div className="grid gap-4">
            <h2 className="h-section">
              {af ? "Die woordmerk" : "The wordmark"}
            </h2>
            <p className="text-[var(--ink)] measure leading-relaxed">
              {af
                ? "Die slotmerk het drie dele. ORYX en INSTITUTE gebruik 'n klassieke serif in ink #181713. 理工 beteken wetenskap en ingenieurswese. Dit staan waar Polytechnic in die regte naam verskyn en gebruik maroen #71111F."
                : "The lockup has three parts. ORYX and INSTITUTE use a classic serif in ink #181713. 理工 means science and engineering. It stands where Polytechnic appears in the legal name and uses maroon #71111F."}
            </p>
            <p className="text-[var(--ink)] measure leading-relaxed">
              {af
                ? "理工 belyn met die ORYX-basislyn in die verskafde kunswerk. Die woordmerk is vas. Moet dit nooit herteken, herstapel, vervang of in 'n ander lettertipe set nie. Die webwerf gee die verskafde vektorpaaie weer."
                : "理工 aligns to the ORYX baseline in the supplied artwork. The wordmark is fixed. Never redraw, restack, substitute, or set it in another typeface. The site renders the supplied vector paths."}
            </p>
          </div>
        </div>
      </section>

      {/* The emblem */}
      <section
        id="brand-emblem"
        data-chapter={af ? "Die embleem" : "The emblem"}
        className="on-paper-2 section-lg"
      >
        <div className="shell grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] items-center">
          <div className="bg-[var(--maroon)] p-12 md:p-16 flex items-center justify-center rounded-[var(--radius-md)]">
            <SafeImage
              src="/brand/oryx-emblem-ivory.svg"
              alt="The shield emblem, reverse"
              className="h-36 w-auto"
            />
          </div>
          <div className="grid gap-4">
            <h2 className="h-section">
              {af ? "Die embleem" : "The emblem"}
            </h2>
            <p className="text-[var(--ink)] measure leading-relaxed">
              {af
                ? "Die maroenskild het sy horingmerk in wit uitgesny. Dit staan alleen op 'n besigheidskaartjie se agterkant. Dit sentreer op wit op 'n notakaart en sit regs van die slotmerk op 'n koevert."
                : "The maroon shield has its horn-mark knocked through in white. It stands alone on a business card's reverse. It centres on white on a notecard and sits to the right of the lockup on an envelope."}
            </p>
            <p className="text-[var(--ink)] measure leading-relaxed">
              {af
                ? "Die embleem dra geen teks nie en kantel nooit. Sy kleure is slegs maroen en omgekeerde ivoor. Op maroen agtergronde bly die merk ivoor. Op ligte agtergronde bly dit wit."
                : "The emblem carries no text and never tilts. Its colours are maroon and reverse ivory only. On maroon grounds the mark stays ivory. On light grounds it stays white."}
            </p>
          </div>
        </div>
      </section>

      {/* Colour */}
      <section
        id="brand-colour"
        data-chapter={af ? "Kleur" : "Colour"}
        className="on-paper section-lg"
      >
        <div className="shell grid gap-10">
          <div className="max-w-2xl">
            <h2 className="h-section mb-3">
              {af ? "Kleur" : "Colour"}
            </h2>
            <p className="text-[var(--ink)] leading-relaxed">
              {af
                ? "Ses kodes, geneem uit die logokunswerk en die register. Kies enige kleurkaart om sy heksadesimale kode te kopieer."
                : "Six codes, sampled from the logo artwork and the register. Tints between them are mixed from these anchors only, and terracotta never touches a button or the mark. Select any swatch code to copy it."}
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3" data-reveal>
            {BRAND_SWATCHES.map((sw) => {
              const isCopied = copiedId === `hex-${sw.hex}`;
              return (
                <div key={sw.name} className="swatch flex flex-col">
                  <div className={`swatch-chip ${sw.chipClass}`}>
                    <span>{sw.glyph}</span>
                  </div>
                  <div className="swatch-meta grid gap-2 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <p className="font-serif text-lg text-[var(--ink)]">
                        {sw.name}
                      </p>
                      <button
                        type="button"
                        onClick={() => void copyValue(`hex-${sw.hex}`, sw.hex)}
                        aria-label={
                          af
                            ? `Kopieer ${sw.name} ${sw.hex}`
                            : `Copy ${sw.name} ${sw.hex}`
                        }
                        className="btn btn--outline btn--sm inline-flex items-center gap-1.5 tnum"
                      >
                        {isCopied ? (
                          <Check className="w-3.5 h-3.5" aria-hidden="true" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        )}
                        <span>
                          {isCopied
                            ? af
                              ? `Gekopieer ${sw.hex}`
                              : `Copied ${sw.hex}`
                            : sw.hex}
                        </span>
                      </button>
                    </div>
                    <p className="text-[var(--ink)] text-sm">{sw.role}</p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="pt-6 grid gap-6">
            <div className="max-w-2xl grid gap-2">
              <h3 className="h-sub">
                {af
                  ? "Uitgebreide redaksionele palet"
                  : "Editorial artwork and surface accents"}
              </h3>
              <p className="text-[var(--ink)] text-sm leading-relaxed">
                {af
                  ? "Ondersteunende risograaf-tone vir illustrasieplate en subtiele vlakke. Die skild en hoofknoppies bly streng by die ses kernkodes hierbo."
                  : "Supporting risograph hues used across mixed-media plates and soft paper surfaces. The shield mark and primary buttons stay strictly within the six register codes above."}
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5" data-reveal>
              {EDITORIAL_SWATCHES.map((sw) => {
                const isCopied = copiedId === `hex-${sw.hex}`;
                return (
                  <div key={sw.name} className="swatch flex flex-col">
                    <div className={`swatch-chip ${sw.chipClass}`}>
                      <span>{sw.glyph}</span>
                    </div>
                    <div className="swatch-meta grid gap-2 flex-1">
                      <p className="font-serif text-lg text-[var(--ink)]">
                        {sw.name}
                      </p>
                      <button
                        type="button"
                        onClick={() => void copyValue(`hex-${sw.hex}`, sw.hex)}
                        aria-label={
                          af
                            ? `Kopieer ${sw.name} ${sw.hex}`
                            : `Copy ${sw.name} ${sw.hex}`
                        }
                        className="btn btn--outline btn--sm inline-flex items-center justify-center gap-1.5 tnum w-full"
                      >
                        {isCopied ? (
                          <Check className="w-3.5 h-3.5" aria-hidden="true" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        )}
                        <span>
                          {isCopied
                            ? af
                              ? `Gekopieer`
                              : `Copied`
                            : sw.hex}
                        </span>
                      </button>
                      <p className="text-[var(--ink)] text-xs leading-relaxed">
                        {sw.role}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Typography, grid and CSS token copy block */}
      <section
        id="brand-typography"
        data-chapter={af ? "Tipografie en rooster" : "Typography and grid"}
        className="on-paper-2 section-lg"
      >
        <div className="shell grid gap-10">
          <div className="max-w-2xl">
            <h2 className="h-section mb-3">
              {af ? "Tipografie en rooster" : "Typography and grid"}
            </h2>
            <p className="text-[var(--ink)] leading-relaxed">
              {af
                ? "Drie lettertipes en vaste uitlegmatrikse beheer elke web- en drukblad."
                : "Three typefaces and fixed layout measurements govern every web and printed sheet."}
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3" data-reveal>
            <div className="panel p-7 grid gap-2 content-start">
              <p className="font-serif text-3xl text-[var(--ink)]">Radley</p>
              <p className="text-[var(--ink)] text-sm leading-relaxed">
                {af
                  ? "Vertoonlettertipe. Word vir opskrifte, aanhalings, kaartname en formele merkskrifte gebruik."
                  : "Display serif used for page titles, section headings, pull quotes and card names."}
              </p>
            </div>
            <div className="panel p-7 grid gap-2 content-start">
              <p className="font-sans text-2xl font-medium text-[var(--ink)]">
                Plus Jakarta Sans
              </p>
              <p className="text-[var(--ink)] text-sm leading-relaxed">
                {af
                  ? "Tekslettertipe. Word vir lopende teks, vormvelde, navigasie en tabelle gebruik."
                  : "Body face used for running copy, form fields, navigation and structured tables."}
              </p>
            </div>
            <div className="panel p-7 grid gap-2 content-start">
              <p className="font-serif text-3xl text-[var(--maroon-ink)]">
                Noto Serif SC
              </p>
              <p className="text-[var(--ink)] text-sm leading-relaxed">
                {af
                  ? "Han-metgesel, beperk tot 理工 binne die woordmerk en amptelike kleurpanele."
                  : "Han companion reserved for 理工 inside the wordmark lockup and register specimens."}
              </p>
            </div>
          </div>

          <div className="panel p-6 md:p-7 grid gap-6">
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="grid gap-1">
                <p className="meta">{af ? "Bladbreedte" : "Page shell width"}</p>
                <p className="tnum text-sm font-medium text-[var(--ink)]">
                  78rem max
                </p>
              </div>
              <div className="grid gap-1">
                <p className="meta">
                  {af ? "Skoonmarge" : "Lockup clearspace"}
                </p>
                <p className="tnum text-sm font-medium text-[var(--ink)]">
                  1X cap-height all sides
                </p>
              </div>
              <div className="grid gap-1">
                <p className="meta">{af ? "Lynbreedte" : "Reading measure"}</p>
                <p className="tnum text-sm font-medium text-[var(--ink)]">
                  46ch display, 62ch body
                </p>
              </div>
            </div>

            <div className="pt-2 grid gap-3">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="meta">
                  {af ? "CSS-handelsmerktokens" : "CSS brand tokens"}
                </p>
                <button
                  type="button"
                  onClick={() => void copyValue("css-tokens", CSS_TOKENS_SNIPPET)}
                  className="btn btn--outline btn--sm inline-flex items-center gap-1.5"
                >
                  {copiedId === "css-tokens" ? (
                    <Check className="w-3.5 h-3.5" aria-hidden="true" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  )}
                  <span>
                    {copiedId === "css-tokens"
                      ? af
                        ? "CSS-tokens gekopieer"
                        : "Copied CSS tokens"
                      : af
                      ? "Kopieer CSS-tokens"
                      : "Copy CSS tokens"}
                  </span>
                </button>
              </div>
              <pre className="bg-[var(--paper-2)] p-4 rounded-[var(--radius-xs)] text-xs font-mono text-[var(--ink)] overflow-x-auto leading-relaxed">
                {CSS_TOKENS_SNIPPET}
              </pre>
            </div>
          </div>
        </div>
      </section>

      {/* Clearspace */}
      <section
        id="brand-clearspace"
        data-chapter={af ? "Skoonruimte" : "Clearspace"}
        className="on-paper section-lg"
      >
        <div className="shell grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] items-center">
          <div className="clearspace">
            <div className="clearspace-frame">
              <SafeImage
                src="/brand/oryx-lockup.svg"
                alt="Wordmark clearspace demonstration"
                className="w-56 h-auto"
              />
            </div>
          </div>

          <div className="grid gap-4">
            <h2 className="h-section">
              {af ? "Skoonruimte" : "Clearspace"}
            </h2>
            <p className="text-[var(--ink)] measure leading-relaxed">
              {af
                ? "Die woordmerk hou 'n kantlyn van een X-hoofletterhoogte aan elke kant, gemerk deur die stippelraam. Niks kom binne die raam nie, insluitend teks, lyne of ander elemente se rande."
                : "The wordmark keeps a margin of one X cap-height on every side, marked by the dashed frame. Nothing enters the frame, including type, rules, or edges of other elements."}
            </p>
            <p className="text-[var(--ink)] measure leading-relaxed">
              {af
                ? "Dieselfde kantlyn geld vir die embleem. Verdubbel dit by twyfel. Die merk word nooit saamgepers nie."
                : "The same margin governs the emblem. Double it when in doubt. The mark is never crowded."}
            </p>
          </div>
        </div>
      </section>

      {/* Approved and prohibited uses */}
      <section
        id="brand-rules"
        data-chapter={af ? "Goedgekeurde en verbode gebruike" : "Approved and prohibited uses"}
        className="on-paper-2 section-lg"
      >
        <div className="shell grid gap-10">
          <div className="max-w-2xl">
            <h2 className="h-section mb-3">
              {af ? "Goedgekeurde en verbode gebruike" : "Approved and prohibited uses"}
            </h2>
            <p className="text-[var(--ink)]">
              {af
                ? "Ses plate, twee goedgekeur en vier verbode. Die verbode plate wys behandelings wat uitgesluit bly."
                : "Six plates, two approved and four prohibited. The prohibited plates demonstrate forbidden treatments."}
            </p>
          </div>

          <div className="dd-grid" data-reveal>
            <div className="panel p-6 grid gap-3.5">
              <div className="dd-plate">
                <SafeImage
                  src="/brand/oryx-lockup.svg"
                  alt="Correct lockup on light paper"
                  className="w-44 h-auto"
                />
              </div>
              <p className="text-sm font-medium text-[var(--maroon-ink)]">
                {af ? "Goedgekeur" : "Approved"}
              </p>
              <p className="text-[var(--ink)] text-sm">
                {af
                  ? "Die slotmerk op papier, ink en maroen, in rus."
                  : "The lockup on paper, ink and maroon, at rest."}
              </p>
            </div>

            <div className="panel p-6 grid gap-3.5">
              <div className="dd-plate dd-plate--maroon">
                <SafeImage
                  src="/brand/oryx-lockup-ivory.svg"
                  alt="Correct reverse lockup on maroon"
                  className="w-44 h-auto"
                />
              </div>
              <p className="text-sm font-medium text-[var(--maroon-ink)]">
                {af ? "Goedgekeur" : "Approved"}
              </p>
              <p className="text-[var(--ink)] text-sm">
                {af
                  ? "Die omgekeerde slotmerk, ivoor op maroen."
                  : "The reverse lockup, ivory on the maroon ground."}
              </p>
            </div>

            <div className="panel p-6 grid gap-3.5">
              <div className="dd-plate dd-plate--terracotta">
                <SafeImage
                  src="/brand/oryx-lockup.svg"
                  alt="Incorrectly placed lockup on terracotta"
                  className="w-44 h-auto opacity-80"
                />
              </div>
              <p className="meta">{af ? "Verbode" : "Prohibited"}</p>
              <p className="text-[var(--ink)] text-sm">
                {af
                  ? "Moet nooit die merk herkleur nie. Terracotta is vir stroke en beelde, nie die logo nie."
                  : "Never recolour the mark. Terracotta is for bands and imagery, not the logo."}
              </p>
            </div>

            <div className="panel p-6 grid gap-3.5">
              <div className="dd-plate">
                <SafeImage
                  src="/brand/oryx-lockup.svg"
                  alt="Incorrectly tilted lockup"
                  className="w-44 h-auto -rotate-6"
                />
              </div>
              <p className="meta">{af ? "Verbode" : "Prohibited"}</p>
              <p className="text-[var(--ink)] text-sm">
                {af
                  ? "Moet nooit die slotmerk skeef trek of draai nie."
                  : "Never skew or rotate the lockup."}
              </p>
            </div>

            <div className="panel p-6 grid gap-3.5">
              <div className="dd-plate">
                <SafeImage
                  src="/brand/oryx-lockup.svg"
                  alt="Incorrect lockup with drop shadow"
                  className="w-44 h-auto prohibited-shadow"
                />
              </div>
              <p className="meta">{af ? "Verbode" : "Prohibited"}</p>
              <p className="text-[var(--ink)] text-sm">
                {af
                  ? "Moet nooit 'n valskadu byvoeg nie. Die merk druk altyd plat."
                  : "Never add a drop shadow. The mark prints flat, always."}
              </p>
            </div>

            <div className="panel p-6 grid gap-3.5">
              <div className="dd-plate">
                <div className="text-center font-sans text-sm font-bold text-[var(--ink)] leading-tight">
                  <div>ORYX</div>
                  <div className="text-[var(--maroon-ink)]">理工</div>
                  <div>INSTITUTE</div>
                </div>
              </div>
              <p className="meta">{af ? "Verbode" : "Prohibited"}</p>
              <p className="text-[var(--ink)] text-sm">
                {af
                  ? "Moet nooit die slotmerk herstapel of in 'n ander lettertipe herbou nie."
                  : "Never restack the lockup or rebuild it in another typeface."}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* The print kit + Attached Official Letterhead Related Template */}
      <section
        id="brand-print-kit"
        data-chapter={af ? "Die drukstel en briefhoof" : "The print kit and letterhead"}
        className="on-paper section-lg"
      >
        <div className="shell grid gap-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <h2 className="h-section mb-3">
                {af ? "Die drukstel" : "The print kit"}
              </h2>
              <p className="text-[var(--ink)] leading-relaxed">
                {af
                  ? "Die gedrukte stukke van die instituut, in die huisregister gefotografeer, saam met die gereed-vir-gebruik briefhoofsjabloon."
                  : "The core stationery pieces the institute publishes while it is being established, alongside the ready-to-use letterhead template."}
              </p>
            </div>

            <div
              className="flex flex-wrap gap-2"
              role="tablist"
              aria-label={af ? "Kies drukstuk" : "Select stationery specimen"}
            >
              {printPlates.map((plate, idx) => (
                <button
                  key={plate.src}
                  type="button"
                  role="tab"
                  aria-selected={activePlateIndex === idx}
                  onClick={() => setActivePlateIndex(idx)}
                  className={
                    activePlateIndex === idx ? "btn btn--sm" : "btn btn--outline btn--sm"
                  }
                >
                  {plate.title}
                </button>
              ))}
            </div>
          </div>

          <div className="glass-panel p-6 md:p-8 grid gap-5">
            <div className="plate aspect-[16/9]">
              <SafeImage
                src={activePlate.src}
                alt={activePlate.alt}
                className="w-full h-full object-cover"
                loading="eager"
              />
              <div className="img-aperture" aria-hidden="true" />
            </div>
            <p className="meta">{activePlate.label}</p>
          </div>

          {/* Attached Related Template: Official A4 Letterhead */}
          <div className="glass-panel p-6 md:p-9 grid gap-8 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] items-center">
            <div className="bg-[var(--specimen-paper)] p-4 sm:p-6 rounded-[var(--radius-sm)] shadow-[var(--glass-shadow)] flex items-center justify-center">
              <SafeImage
                src="/brand/oryx-letterhead-template.svg"
                alt={
                  af
                    ? "Amptelike Oryx A4-briefhoofsjabloon met slotmerk en skild"
                    : "Official Oryx A4 letterhead template with wordmark and shield"
                }
                className="w-full max-w-[19rem] h-auto"
                loading="eager"
              />
            </div>

            <div className="grid gap-4 content-start">
              <p className="meta text-[var(--maroon-ink)]">
                {af ? "Verwante sjabloon" : "Related template"}
              </p>
              <h3 className="h-section">
                {af
                  ? "Amptelike A4-briefhoof"
                  : "Official A4 letterhead template"}
              </h3>
              <p className="text-[var(--ink)] measure leading-relaxed">
                {af
                  ? "Gebruik die aangehegte A4-vektorsjabloon vir formele briewe, voorstelle en amptelike notas, of kopieer die HTML-sjabloon hieronder om te wysig of te druk."
                  : "Download the attached A4 vector template for correspondence and proposals, or copy the HTML template below to edit in any word processor or print."}
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href="/brand/oryx-letterhead-template.svg"
                  download="oryx-letterhead-template.svg"
                  className="btn btn--sm inline-flex items-center gap-1.5"
                >
                  <Download className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{af ? "Laai A4 SVG af" : "Download A4 SVG"}</span>
                </a>
                <button
                  type="button"
                  onClick={() =>
                    void copyValue("letterhead-html", LETTERHEAD_HTML_TEMPLATE)
                  }
                  className="btn btn--outline btn--sm inline-flex items-center gap-1.5"
                >
                  {copiedId === "letterhead-html" ? (
                    <Check className="w-3.5 h-3.5" aria-hidden="true" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  )}
                  <span>
                    {copiedId === "letterhead-html"
                      ? af
                        ? "HTML-sjabloon gekopieer"
                        : "Copied letterhead HTML"
                      : af
                      ? "Kopieer briefhoof-HTML"
                      : "Copy letterhead HTML"}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="btn btn--outline btn--sm inline-flex items-center gap-1.5"
                >
                  <Printer className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{af ? "Druk bladsy" : "Print"}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Specimens */}
      <section
        id="brand-specimens"
        data-chapter={af ? "Voorbeelde" : "Specimens"}
        className="on-paper-2 section-lg"
      >
        <div className="shell grid gap-8">
          <div className="max-w-2xl">
            <h2 className="h-section mb-3">
              {af ? "Voorbeelde" : "Specimens"}
            </h2>
            <p className="text-[var(--ink)] leading-relaxed">
              {af
                ? "Die merke, collage-studies en argiefboekdele van die Oryx-register op warm argiefpapier, saliegroen en terracotta."
                : "The marks, study plates and archival volumes of the Oryx register, presented on warm archival paper, sage and terracotta."}
            </p>
          </div>

          <div className="grid gap-12 md:grid-cols-2" data-reveal>
            {BRAND_SPECIMENS.map((sp) => {
              const isVector = sp.src.endsWith(".svg");
              return (
                <div
                  key={sp.caption}
                  className={`specimen ${
                    sp.terracotta ? "specimen--terracotta" : "panel"
                  }`}
                >
                  <SafeImage
                    src={sp.src}
                    alt={sp.alt}
                    loading="eager"
                    className={
                      isVector
                        ? "h-44 w-auto object-contain"
                        : "aspect-square w-full max-w-[19rem] object-cover rounded-[var(--radius-sm)] shadow-[var(--glass-shadow)]"
                    }
                  />
                  <p
                    className={
                      sp.terracotta
                        ? "text-sm font-medium text-[var(--ivory)]"
                        : "meta"
                    }
                  >
                    {sp.caption}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* The voice and copyable approved lines */}
      <section
        id="brand-voice"
        data-chapter={af ? "Die stem" : "The voice"}
        className="on-paper section-lg"
      >
        <div className="shell grid gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] items-start">
          <div className="grid gap-5 content-start">
            <h2 className="h-section">
              {af ? "Die stem, met 'n duidelike grens" : "The voice, with a bar"}
            </h2>
            <p className="lede">
              {af
                ? "Direk, spesifiek en kalm. Noem die feit in eenvoudige taal en hou op."
                : "Direct, specific and calm. State the fact in plain language, then stop."}
            </p>
            <ul className="grid gap-3 pt-2" data-reveal>
              <li className="panel p-4 text-sm text-[var(--ink)]">
                {af
                  ? "Openbare teks bly feitelik, bondig en aktueel."
                  : "Public copy must stay factual, concise and current."}
              </li>
              <li className="panel p-4 text-sm text-[var(--ink)]">
                {af
                  ? "Gebruik 'n spesifieke bron, plek, handeling of status in plaas van algemene lof."
                  : "Use a specific source, place, action or status instead of broad praise."}
              </li>
              <li className="panel p-4 text-sm text-[var(--ink)]">
                {af
                  ? "Vermy herhaalde sinpatrone, kunsmatige lyste en onnodige vrywarings."
                  : "Avoid repeated sentence frames, manufactured lists and unnecessary disclaimers."}
              </li>
              <li className="panel p-4 text-sm text-[var(--ink)]">
                {af
                  ? "Stel instellingstatus duidelik, insluitend wat in ontwikkeling bly."
                  : "State institutional status in clear terms, including what remains in development."}
              </li>
            </ul>
          </div>

          <div className="panel p-7 md:p-8 grid gap-5 content-start">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="h-sub">
                {af ? "Goedgekeurde lyne" : "Approved lines"}
              </h3>
              <button
                type="button"
                onClick={() =>
                  void copyValue("all-approved-lines", APPROVED_LINES.join("\n"))
                }
                className="btn btn--outline btn--sm inline-flex items-center gap-1.5"
              >
                {copiedId === "all-approved-lines" ? (
                  <Check className="w-3.5 h-3.5" aria-hidden="true" />
                ) : (
                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                )}
                <span>
                  {copiedId === "all-approved-lines"
                    ? af
                      ? "Alles gekopieer"
                      : "Copied all"
                    : af
                    ? "Kopieer alles"
                    : "Copy all lines"}
                </span>
              </button>
            </div>
            <ul className="grid gap-2.5">
              {APPROVED_LINES.map((line, idx) => {
                const lineKey = `line-${idx}`;
                const isCopied = copiedId === lineKey;
                return (
                  <li
                    key={line}
                    className="bg-[var(--paper)] p-3.5 rounded-[var(--radius-xs)] flex items-center justify-between gap-3"
                  >
                    <span className="text-sm text-[var(--ink)]">{line}</span>
                    <button
                      type="button"
                      onClick={() => void copyValue(lineKey, line)}
                      aria-label={af ? `Kopieer lyn ${idx + 1}` : `Copy line ${idx + 1}`}
                      className="btn btn--outline btn--sm shrink-0 inline-flex items-center gap-1"
                    >
                      {isCopied ? (
                        <Check className="w-3.5 h-3.5" aria-hidden="true" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      )}
                      <span>
                        {isCopied ? (af ? "Gekopieer" : "Copied") : af ? "Kopieer" : "Copy"}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
