import assert from "node:assert/strict";
import test from "node:test";
import { breadcrumbsFor, breadcrumbGraph } from "../src/lib/structured-data.ts";

test("breadcrumbsFor omits 404 /legal parent and resolves legal child routes directly", () => {
  const privacy = breadcrumbsFor("en", "/legal/privacy");
  assert.deepEqual(
    privacy.map((c) => c.path),
    ["/legal/privacy"]
  );
  assert.equal(privacy.some((c) => c.path === "/legal"), false);

  const termsAf = breadcrumbsFor("af", "/af/legal/terms");
  assert.deepEqual(
    termsAf.map((c) => c.path),
    ["/legal/terms"]
  );
});

test("breadcrumbsFor resolves institutions, institutions/[slug], thanks, and tangi in EN and AF", () => {
  const inst = breadcrumbsFor("en", "/institutions");
  assert.deepEqual(inst.map((c) => c.name), ["Namibian education routes"]);

  const nust = breadcrumbsFor("en", "/institutions/nust");
  assert.deepEqual(nust.map((c) => c.path), ["/institutions", "/institutions/nust"]);
  assert.equal(nust[1]?.name, "Namibia University of Science and Technology (NUST)");

  const thanksAf = breadcrumbsFor("af", "/af/thanks");
  assert.deepEqual(thanksAf.map((c) => c.name), ["’n Openbare dankie"]);

  const tangi = breadcrumbsFor("en", "/tangi");
  assert.deepEqual(tangi.map((c) => c.name), ["Tangi Iigonda"]);
});

test("breadcrumbGraph builds schema.org BreadcrumbList with localized URLs", () => {
  const ld = breadcrumbGraph("af", "/af/institutions/unam");
  assert.ok(ld);
  assert.equal(ld["@type"], "BreadcrumbList");
  const items = ld.itemListElement;
  assert.equal(items.length, 3);
  assert.equal(items[0].item, "https://www.oryxinstitute.org/af");
  assert.equal(items[1].item, "https://www.oryxinstitute.org/af/institutions");
  assert.equal(items[2].item, "https://www.oryxinstitute.org/af/institutions/unam");
});
