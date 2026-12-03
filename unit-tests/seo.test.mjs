import assert from "node:assert/strict";
import test from "node:test";
import { defaultSocialImage, pageMetadata, publicUrl } from "../src/lib/seo.ts";

test("publicUrl generates canonical English and Afrikaans URLs", () => {
  assert.equal(publicUrl("en", "/"), "https://www.oryxinstitute.org/");
  assert.equal(publicUrl("en", "/about"), "https://www.oryxinstitute.org/about");
  assert.equal(publicUrl("af", "/about"), "https://www.oryxinstitute.org/af/about");
});

test("pageMetadata appends brand suffix once and configures language alternates", () => {
  const meta = pageMetadata({
    lang: "en",
    path: "/status",
    title: "Institutional Status",
    description: "Status disclosure.",
    image: defaultSocialImage,
  });

  assert.deepEqual(meta.title, { absolute: "Institutional Status | Oryx Institute" });
  assert.equal(meta.alternates?.canonical, "https://www.oryxinstitute.org/status");
  assert.equal(meta.openGraph?.locale, "en_NA");
});

test("pageMetadata respects index: false and includeLanguageAlternates: false", () => {
  const meta = pageMetadata({
    lang: "af",
    path: "/corner-spa",
    canonicalPath: "/ventures/corner-spa",
    title: "Corner Spa | Oryx Instituut",
    description: "Eerste bedryfsonderneming.",
    image: defaultSocialImage,
    index: false,
    includeLanguageAlternates: false,
  });

  assert.deepEqual(meta.title, { absolute: "Corner Spa | Oryx Instituut" });
  assert.deepEqual(meta.robots, { index: false, follow: true });
  assert.deepEqual(meta.alternates, {
    canonical: "https://www.oryxinstitute.org/af/ventures/corner-spa",
  });
});
