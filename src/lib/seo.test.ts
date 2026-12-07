import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { FAQ_ITEMS, SEARCH_INDEX } from "../data/site";
import { IMAGE_DIMENSIONS, STORY_MEDIA } from "./media";
import {
  buildArticleSchema,
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildOrganizationSchema,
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

test("brand OG, PNG icon, and partner logo assets exist on disk", () => {
  for (const asset of [
    "/brand/og-default.png",
    "/brand/icon-192.png",
    "/brand/icon-512.png",
    "/brand/apple-touch-icon.png",
    "/images/partners/mendozer-light.svg",
    "/images/partners/mendozer-dark.svg",
    "/images/partners/tangison-light.svg",
    "/images/partners/tangison-dark.svg",
  ]) {
    const diskPath = path.join(process.cwd(), "public", asset);
    assert.ok(fs.existsSync(diskPath), `Missing brand/partner asset: ${diskPath}`);
  }
});

test("all legal compliance route pages exist in English and Afrikaans", () => {
  for (const pageFile of [
    "src/app/(site)/legal/privacy/page.tsx",
    "src/app/(site)/legal/terms/page.tsx",
    "src/app/(site)/legal/cookies/page.tsx",
    "src/app/(site)/legal/refund-policy/page.tsx",
    "src/app/(site)/af/legal/privacy/page.tsx",
    "src/app/(site)/af/legal/terms/page.tsx",
    "src/app/(site)/af/legal/cookies/page.tsx",
    "src/app/(site)/af/legal/refund-policy/page.tsx",
    "src/app/error.tsx",
    "src/app/global-error.tsx",
    "src/app/not-found.tsx",
  ]) {
    assert.ok(fs.existsSync(path.join(process.cwd(), pageFile)), `Missing route file: ${pageFile}`);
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

test("every route in ROUTE_META has unique bilingual titles and well-sized descriptions", () => {
  const seenEnDescriptions = new Set<string>();
  const seenAfDescriptions = new Set<string>();

  for (const [route, meta] of Object.entries(ROUTE_META)) {
    assert.ok(meta.title.en.length >= 25 && meta.title.en.length <= 70, `EN title length on ${route}: ${meta.title.en.length}`);
    assert.ok(meta.title.af.length >= 20 && meta.title.af.length <= 75, `AF title length on ${route}: ${meta.title.af.length}`);
    assert.ok(meta.description.en.length >= 110 && meta.description.en.length <= 170, `EN desc length on ${route}: ${meta.description.en.length}`);
    assert.ok(meta.description.af.length >= 100 && meta.description.af.length <= 175, `AF desc length on ${route}: ${meta.description.af.length}`);
    assert.equal(seenEnDescriptions.has(meta.description.en), false, `Duplicate EN description on ${route}`);
    assert.equal(seenAfDescriptions.has(meta.description.af), false, `Duplicate AF description on ${route}`);
    seenEnDescriptions.add(meta.description.en);
    seenAfDescriptions.add(meta.description.af);
  }
});

test("buildRouteMetadata emits self-referencing canonicals and reciprocal hreflang alternates", () => {
  const enHome = buildRouteMetadata("/", "en");
  const afHome = buildRouteMetadata("/", "af");
  const afPractice = buildRouteMetadata("/practice", "af");

  assert.equal(enHome.alternates?.canonical, `${SITE_ORIGIN}/`);
  assert.equal(afHome.alternates?.canonical, `${SITE_ORIGIN}/af`);
  assert.equal(afPractice.alternates?.canonical, `${SITE_ORIGIN}/af/practice`);

  assert.deepEqual(afPractice.alternates?.languages, {
    en: `${SITE_ORIGIN}/practice`,
    af: `${SITE_ORIGIN}/af/practice`,
    "x-default": `${SITE_ORIGIN}/practice`,
  });
});

test("Schema.org builders output valid structured data types", () => {
  const org = buildOrganizationSchema();
  assert.equal(org["@context"], "https://schema.org");
  assert.equal(org["@graph"].length, 2);

  const crumb = buildBreadcrumbSchema("/practice", "Business Counselling | Oryx Institute", "en");
  assert.equal(crumb["@type"], "BreadcrumbList");
  assert.equal(crumb.itemListElement.length, 2);

  const faq = buildFaqSchema(FAQ_ITEMS.en);
  assert.equal(faq["@type"], "FAQPage");
  assert.equal(faq.mainEntity.length, FAQ_ITEMS.en.length);

  const person = buildPersonSchema("en");
  assert.equal(person["@type"], "Person");

  const article = buildArticleSchema("en");
  assert.equal(article["@type"], "Article");
});
