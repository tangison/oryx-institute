import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import manifest from "../app/manifest";
import sitemap from "../app/sitemap";
import { FAQ_ITEMS, RESEARCH_NOTES, SEARCH_INDEX } from "../data/site";
import { IMAGE_DIMENSIONS, STORY_MEDIA } from "./media";
import {
  buildArticleSchema,
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildOrganizationSchema,
  buildPageSchema,
  buildPersonSchema,
} from "./schema";
import { buildRouteMetadata, ROUTE_META, SITE_ORIGIN } from "./titles";

test("all raster assets in STORY_MEDIA are compressed WebP files on disk with known dimensions", () => {
  for (const [key, src] of Object.entries(STORY_MEDIA)) {
    assert.ok(src.endsWith(".webp"), `${key} must be .webp, got ${src}`);
    assert.ok(IMAGE_DIMENSIONS[src], `${key} missing from IMAGE_DIMENSIONS`);
    const diskPath = path.join(process.cwd(), "public", src);
    assert.ok(fs.existsSync(diskPath), `Missing image file on disk: ${diskPath}`);
  }
});

test("every STORY_MEDIA key is referenced across components, views, or media slides", () => {
  const srcRoot = path.join(process.cwd(), "src");
  const files: string[] = [];
  const walk = (dir: string) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) walk(full);
      else if (entry.name.endsWith(".ts") || entry.name.endsWith(".tsx")) files.push(full);
    }
  };
  walk(srcRoot);
  const combined = files
    .filter((f) => !f.endsWith("seo.test.ts"))
    .map((f) => fs.readFileSync(f, "utf8"))
    .join("\n");

  for (const key of Object.keys(STORY_MEDIA)) {
    assert.ok(
      combined.includes(`STORY_MEDIA.${key}`),
      `Dead unused media key STORY_MEDIA.${key}`
    );
  }
});

test("brand OG, PNG icon, footer backdrop, and partner logo assets exist on disk", () => {
  for (const asset of [
    "/brand/og-default.png",
    "/brand/icon-192.png",
    "/brand/icon-512.png",
    "/brand/apple-touch-icon.png",
    "/images/oryx/oryx-sossusvlei-crest.webp",
    "/images/partners/tangison-light.svg",
    "/images/partners/tangison-dark.svg",
  ]) {
    const diskPath = path.join(process.cwd(), "public", asset);
    assert.ok(fs.existsSync(diskPath), `Missing brand/partner asset: ${diskPath}`);
  }
});

test("zero Mendozer references remain anywhere in src/ or public/", () => {
  const roots = [path.join(process.cwd(), "src"), path.join(process.cwd(), "public")];
  const walk = (dir: string, acc: string[]) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) walk(full, acc);
      else if (/\.(ts|tsx|css|txt|json|svg)$/i.test(entry.name)) acc.push(full);
    }
  };
  const files: string[] = [];
  for (const root of roots) walk(root, files);
  for (const file of files) {
    if (file.endsWith("seo.test.ts")) continue;
    const text = fs.readFileSync(file, "utf8");
    assert.equal(
      /mendozer/i.test(text),
      false,
      `Unexpected Mendozer reference in ${path.relative(process.cwd(), file)}`
    );
  }
});

test("all legal compliance route pages exist in English and Afrikaans", () => {
  for (const pageFile of [
    "src/app/(en)/(site)/legal/privacy/page.tsx",
    "src/app/(en)/(site)/legal/terms/page.tsx",
    "src/app/(en)/(site)/legal/cookies/page.tsx",
    "src/app/(en)/(site)/legal/refund-policy/page.tsx",
    "src/app/(en)/(site)/legal/accessibility/page.tsx",
    "src/app/(af)/af/(site)/legal/privacy/page.tsx",
    "src/app/(af)/af/(site)/legal/terms/page.tsx",
    "src/app/(af)/af/(site)/legal/cookies/page.tsx",
    "src/app/(af)/af/(site)/legal/refund-policy/page.tsx",
    "src/app/(af)/af/(site)/legal/accessibility/page.tsx",
    "src/app/error.tsx",
    "src/app/global-error.tsx",
    "src/app/(en)/not-found.tsx",
    "src/app/(af)/not-found.tsx",
    "src/app/(en)/layout.tsx",
    "src/app/(af)/layout.tsx",
    "src/app/(en)/(site)/portal/page.tsx",
    "src/app/(af)/af/(site)/portal/page.tsx",
  ]) {
    assert.ok(fs.existsSync(path.join(process.cwd(), pageFile)), `Missing route file: ${pageFile}`);
  }
});

test("static discovery artifacts exist in public/", () => {
  for (const file of [
    "public/llms.txt",
    "public/.well-known/security.txt",
    "public/favicon.ico",
    "public/apple-touch-icon.png",
  ]) {
    const full = path.join(process.cwd(), file);
    assert.ok(fs.existsSync(full), `Missing discovery artifact: ${file}`);
    assert.ok(fs.statSync(full).size > 0, `Empty discovery artifact: ${file}`);
  }
});

test("every static route in ROUTE_META appears in SEARCH_INDEX for both locales", () => {
  const enPaths = new Set(SEARCH_INDEX.filter((e) => e.locale === "en").map((e) => e.path));
  const afPaths = new Set(SEARCH_INDEX.filter((e) => e.locale === "af").map((e) => e.path));

  for (const route of Object.keys(ROUTE_META)) {
    assert.ok(enPaths.has(route), `Missing English SEARCH_INDEX entry for ${route}`);
    const afRoute = route === "/" ? "/af" : `/af${route}`;
    assert.ok(afPaths.has(afRoute), `Missing Afrikaans SEARCH_INDEX entry for ${afRoute}`);
  }
});

test("every route in ROUTE_META has unique bilingual titles, well-sized descriptions, and proper Afrikaans diaereses", () => {
  const seenEnDescriptions = new Set<string>();
  const seenAfDescriptions = new Set<string>();
  const forbiddenAsciiForms = /\b(Namibie|primere|vroee|finansiele)\b/i;

  for (const [route, meta] of Object.entries(ROUTE_META)) {
    assert.ok(meta.title.en.length >= 25 && meta.title.en.length <= 70, `EN title length on ${route}: ${meta.title.en.length}`);
    assert.ok(meta.title.af.length >= 20 && meta.title.af.length <= 75, `AF title length on ${route}: ${meta.title.af.length}`);
    assert.ok(meta.description.en.length >= 110 && meta.description.en.length <= 170, `EN desc length on ${route}: ${meta.description.en.length}`);
    assert.ok(meta.description.af.length >= 100 && meta.description.af.length <= 175, `AF desc length on ${route}: ${meta.description.af.length}`);
    assert.equal(forbiddenAsciiForms.test(meta.title.af), false, `Unaccented Afrikaans title on ${route}: ${meta.title.af}`);
    assert.equal(forbiddenAsciiForms.test(meta.description.af), false, `Unaccented Afrikaans description on ${route}: ${meta.description.af}`);
    assert.equal(seenEnDescriptions.has(meta.description.en), false, `Duplicate EN description on ${route}`);
    assert.equal(seenAfDescriptions.has(meta.description.af), false, `Duplicate AF description on ${route}`);
    seenEnDescriptions.add(meta.description.en);
    seenAfDescriptions.add(meta.description.af);
  }
});

test("buildRouteMetadata emits self-referencing canonicals, reciprocal hreflang alternates, and optional noIndex", () => {
  const enHome = buildRouteMetadata("/", "en");
  const afHome = buildRouteMetadata("/", "af");
  const afPractice = buildRouteMetadata("/practice", "af");
  const spaEmbed = buildRouteMetadata("/corner-spa", "en", { noIndex: true });

  assert.equal(enHome.alternates?.canonical, `${SITE_ORIGIN}/`);
  assert.equal(afHome.alternates?.canonical, `${SITE_ORIGIN}/af`);
  assert.equal(afPractice.alternates?.canonical, `${SITE_ORIGIN}/af/practice`);
  assert.deepEqual(spaEmbed.robots, { index: false, follow: true });

  assert.deepEqual(afPractice.alternates?.languages, {
    en: `${SITE_ORIGIN}/practice`,
    af: `${SITE_ORIGIN}/af/practice`,
    "x-default": `${SITE_ORIGIN}/practice`,
  });
});

test("Schema.org builders output valid structured data @graph types", () => {
  const org = buildOrganizationSchema();
  assert.equal(org["@context"], "https://schema.org");
  assert.equal(org["@graph"].length, 3);

  const crumb = buildBreadcrumbSchema("/practice", "Business Counselling | Oryx Institute", "en");
  assert.equal(crumb["@type"], "BreadcrumbList");
  assert.equal(crumb.itemListElement.length, 2);

  const faq = buildFaqSchema(FAQ_ITEMS.en);
  assert.equal(faq["@type"], "FAQPage");
  assert.equal(faq.mainEntity.length, FAQ_ITEMS.en.length);

  const person = buildPersonSchema("en");
  assert.equal(person["@type"], "Person");

  const article = buildArticleSchema("en");
  assert.equal(article["@type"], "BlogPosting");
  assert.equal(article.datePublished, "2026-11-05T00:00:00Z");
  assert.equal(article.dateModified, "2026-12-17T00:00:00Z");

  const instCrumb = buildBreadcrumbSchema("/institutions/unam", "UNAM", "en");
  assert.equal(instCrumb.itemListElement.length, 3);
  assert.equal(instCrumb.itemListElement[1].name, "Institutions");
  assert.equal(instCrumb.itemListElement[2].name, "UNAM");

  const blogCrumb = buildBreadcrumbSchema("/blog/corner-spa", "Corner Spa", "af");
  assert.equal(blogCrumb.itemListElement.length, 3);
  assert.equal(blogCrumb.itemListElement[1].name, "Blog");
  assert.equal(blogCrumb.itemListElement[2].name, "Corner Spa");

  const faqPageGraph = buildPageSchema("/faq", "FAQ", "en");
  assert.equal(faqPageGraph["@context"], "https://schema.org");
  assert.ok(faqPageGraph["@graph"].some((n) => n["@type"] === "FAQPage"));
  assert.ok(faqPageGraph["@graph"].some((n) => n["@type"] === "BreadcrumbList"));

  const researchGraph = buildPageSchema("/research", "Research", "en");
  assert.ok(researchGraph["@graph"].some((n) => n["@type"] === "CollectionPage"));
  assert.ok(researchGraph["@graph"].some((n) => n["@type"] === "ItemList"));

  const spaBlogGraph = buildPageSchema("/blog/corner-spa", "Corner Spa", "en");
  assert.ok(spaBlogGraph["@graph"].some((n) => n["@type"] === "BlogPosting"));
  assert.equal(/mendozer/i.test(JSON.stringify(spaBlogGraph)), false);
  assert.ok(JSON.stringify(spaBlogGraph).includes("https://schema.org/Discontinued"));

  const applyGraph = buildPageSchema("/apply", "Enquire", "en");
  assert.ok(applyGraph["@graph"].some((n) => n["@type"] === "ContactPage"));
  assert.ok(applyGraph["@graph"].some((n) => n["@type"] === "ContactPoint"));
  assert.equal(applyGraph["@graph"].some((n) => n["@type"] === "HowTo"), false);
});

test("every published research note links to at least one underlying data source", () => {
  assert.ok(RESEARCH_NOTES.length >= 4);
  for (const note of RESEARCH_NOTES) {
    assert.ok(note.sources.length > 0, `${note.id} missing underlying sources`);
    for (const source of note.sources) {
      assert.ok(source.label.length > 0);
      assert.ok(source.url.startsWith("https://") || source.url.startsWith("/"));
    }
  }
});

test("web app manifest exposes PWA metadata, maskable icons and canonical start_url", () => {
  const m = manifest();
  assert.equal(m.id, "/");
  assert.equal(m.start_url, "/");
  assert.equal(m.lang, "en");
  assert.equal(m.display, "standalone");
  assert.ok(Array.isArray(m.icons) && m.icons.length >= 5);
  assert.ok(m.icons.some((icon) => icon.purpose === "maskable" && icon.sizes === "192x192"));
  assert.ok(m.icons.some((icon) => icon.purpose === "maskable" && icon.sizes === "512x512"));
});

test("sitemap covers every indexed route in both English and Afrikaans with canonical origin", () => {
  const entries = sitemap();
  const urls = new Set(entries.map((e) => e.url));
  assert.ok(urls.has(`${SITE_ORIGIN}/`));
  assert.ok(urls.has(`${SITE_ORIGIN}/af`));
  assert.ok(urls.has(`${SITE_ORIGIN}/links`));
  assert.ok(urls.has(`${SITE_ORIGIN}/af/links`));
  assert.equal(urls.has(`${SITE_ORIGIN}/portal`), false);
  assert.equal(urls.has(`${SITE_ORIGIN}/af/portal`), false);
  assert.equal(urls.has(`${SITE_ORIGIN}/corner-spa`), false);
});

test("retired wrong-emblem legacy assets are removed from STORY_MEDIA, BrandPage, and public/images/oryx", () => {
  const retired = [
    "oryx-brand-notecard.webp",
    "oryx-brand-letterhead.webp",
    "oryx-specimen-monograph.webp",
  ];
  const mediaValues = Object.values(STORY_MEDIA) as string[];
  const brandPage = fs.readFileSync(path.join(process.cwd(), "src/views/BrandPage.tsx"), "utf8");
  for (const filename of retired) {
    assert.equal(
      mediaValues.some((v) => v.includes(filename)),
      false,
      `Retired asset still in STORY_MEDIA: ${filename}`
    );
    assert.equal(
      brandPage.includes(filename),
      false,
      `Retired asset still referenced in BrandPage.tsx: ${filename}`
    );
    assert.equal(
      fs.existsSync(path.join(process.cwd(), "public/images/oryx", filename)),
      false,
      `Retired wrong-emblem file still exists on disk: ${filename}`
    );
  }
});

test("retired torn-paper collage assets are deleted and unreferenced", () => {
  const retiredCollages = [
    "public/images/studio/oryx-institute-plate.webp",
    "public/images/studio/namibia-horizon-collage.webp",
    "public/images/studio/oryx-studio-showreel.webp",
    "public/images/studio/namibian-architecture-staff.webp",
    "public/images/studio/desert-lodge-monograph.webp",
    "public/images/studio/skeleton-coast-shipwreck.webp",
    "public/images/stories/counsel-roundtable-study.webp",
    "public/images/stories/student-market-fieldwork.webp",
    "public/images/stories/student-venture-workshop.webp",
  ];
  const mediaValues = Object.values(STORY_MEDIA) as string[];
  const siteData = fs.readFileSync(path.join(process.cwd(), "src/data/site.ts"), "utf8");
  const docPreview = fs.readFileSync(path.join(process.cwd(), "public/documents-preview.html"), "utf8");
  for (const relPath of retiredCollages) {
    const filename = path.basename(relPath);
    assert.equal(
      fs.existsSync(path.join(process.cwd(), relPath)),
      false,
      `Retired collage still exists on disk: ${relPath}`
    );
    assert.equal(
      mediaValues.some((v) => v.includes(filename)),
      false,
      `Retired collage still in STORY_MEDIA: ${filename}`
    );
    assert.equal(
      siteData.includes(filename),
      false,
      `Retired collage still in site.ts: ${filename}`
    );
    assert.equal(
      docPreview.includes(filename),
      false,
      `Retired collage still in documents-preview.html: ${filename}`
    );
  }
});

test("retired unbranded stock assets are deleted and unreferenced", () => {
  const retiredStock = [
    "public/images/stories/hero-windhoek-entrepreneur.webp",
    "public/images/stories/owners-desk-review.webp",
    "public/images/stories/katutura-fieldwork.webp",
    "public/images/stories/trainee-workshop-solder.webp",
  ];
  const mediaValues = Object.values(STORY_MEDIA) as string[];
  const srcRoot = path.join(process.cwd(), "src");
  const srcFiles: string[] = [];
  const walk = (dir: string) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) walk(full);
      else if (/\.(ts|tsx|css)$/i.test(entry.name)) srcFiles.push(full);
    }
  };
  walk(srcRoot);
  const combined = srcFiles
    .filter((f) => !f.endsWith("seo.test.ts"))
    .map((f) => fs.readFileSync(f, "utf8"))
    .join("\n");
  for (const relPath of retiredStock) {
    const filename = path.basename(relPath);
    assert.equal(
      fs.existsSync(path.join(process.cwd(), relPath)),
      false,
      `Retired unbranded stock file still exists on disk: ${relPath}`
    );
    assert.equal(
      mediaValues.some((v) => v.includes(filename)),
      false,
      `Retired unbranded stock file still in STORY_MEDIA: ${filename}`
    );
    assert.equal(
      combined.includes(filename),
      false,
      `Retired unbranded stock filename still referenced in src/: ${filename}`
    );
  }
});

test("BrandPage letterhead HTML template and BRAND_DOWNLOADS follow the ultra-minimalist standard", () => {
  const brandPage = fs.readFileSync(path.join(process.cwd(), "src/views/BrandPage.tsx"), "utf8");
  const siteData = fs.readFileSync(path.join(process.cwd(), "src/data/site.ts"), "utf8");

  assert.equal(
    brandPage.includes("Windhoek, Namibia"),
    false,
    "BrandPage.tsx LETTERHEAD_HTML_TEMPLATE must not contain Windhoek, Namibia"
  );
  assert.ok(
    brandPage.includes("oryx-emblem-outline.svg"),
    "BrandPage.tsx letterhead template must reference oryx-emblem-outline.svg watermark"
  );
  assert.equal(
    siteData.includes("Windhoek legal footer"),
    false,
    "BRAND_DOWNLOADS must not falsely claim a Windhoek legal footer"
  );
  assert.ok(
    siteData.includes("/brand/oryx-emblem-outline.svg"),
    "BRAND_DOWNLOADS must include the outline watermark SVG"
  );
  assert.ok(
    siteData.includes("/brand/oryx-qr.svg"),
    "BRAND_DOWNLOADS must include the QR code SVG"
  );
  assert.ok(
    siteData.includes("/brand/oryx-letterhead-continuation.svg"),
    "BRAND_DOWNLOADS must include the continuation letterhead SVG"
  );
  assert.ok(
    siteData.includes("/downloads/oryx-letterhead-and-continuation.pdf"),
    "BRAND_DOWNLOADS must include the 2-page letterhead PDF"
  );

  assert.equal(
    brandPage.includes("IBM Plex Sans"),
    false,
    "BrandPage.tsx must use website fonts (Radley + Plus Jakarta Sans), not IBM Plex Sans"
  );
  assert.equal(
    siteData.includes("IBM Plex Sans"),
    false,
    "BRAND_DOWNLOADS must use website fonts (Radley + Plus Jakarta Sans), not IBM Plex Sans"
  );
  assert.ok(
    siteData.includes("/downloads/oryx-word-fonts.zip"),
    "BRAND_DOWNLOADS must include the Word font pack ZIP"
  );

  for (const relPath of [
    "public/brand/oryx-letterhead-template.svg",
    "public/brand/oryx-letterhead-continuation.svg",
    "public/brand/oryx-letterhead-and-continuation.html",
    "public/downloads/oryx-letterhead-and-continuation.pdf",
    "public/downloads/oryx-word-fonts.zip",
    "public/fonts/plus-jakarta-sans-latin.woff2",
    "public/fonts/word/Radley-Regular.ttf",
    "public/fonts/word/PlusJakartaSans-Regular.ttf",
  ]) {
    const absPath = path.join(process.cwd(), relPath);
    assert.ok(fs.existsSync(absPath), `Missing letterhead deliverable: ${relPath}`);
    assert.ok(fs.statSync(absPath).size > 1000, `Deliverable is unexpectedly small: ${relPath}`);
  }
});

test("email templates and ApplyPage office copy omit avoidable Windhoek office strings", () => {
  const emailSrc = fs.readFileSync(path.join(process.cwd(), "src/lib/email.ts"), "utf8");
  const applySrc = fs.readFileSync(path.join(process.cwd(), "src/views/ApplyPage.tsx"), "utf8");

  assert.equal(emailSrc.includes("Windhoek Office Desk"), false);
  assert.equal(emailSrc.includes("office in Windhoek"), false);
  assert.equal(emailSrc.includes("kantoor in Windhoek"), false);
  assert.equal(applySrc.includes("Windhoek office"), false);
  assert.equal(applySrc.includes("Windhoek-kantoor"), false);
  assert.equal(applySrc.includes("Deliver directly to Windhoek"), false);
  assert.equal(applySrc.includes("to Windhoek"), false);
});

