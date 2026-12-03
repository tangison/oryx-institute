import assert from "node:assert/strict";
import test from "node:test";
import { buildIndex, pageIndexMd, resolveSlug, shelfSlugs } from "../src/lib/md-shelf.ts";

test("shelfSlugs and buildIndex expose public pages including institutions, thanks, and tangi", () => {
  const slugs = shelfSlugs();
  assert.ok(slugs.includes("index"));
  assert.ok(slugs.includes("institutions"));
  assert.ok(slugs.includes("institutions/unam"));
  assert.ok(slugs.includes("thanks"));
  assert.ok(slugs.includes("tangi"));
  assert.equal(buildIndex().length > 15, true);
});

test("resolveSlug returns markdown for index and known pages, and null for unknown slugs", () => {
  const indexMd = resolveSlug("index");
  assert.equal(indexMd, pageIndexMd());
  assert.ok(indexMd?.includes("# Oryx Institute: markdown index"));

  const statusMd = resolveSlug("status");
  assert.ok(statusMd?.includes("# Institutional Status"));
  assert.ok(statusMd?.includes("https://www.oryxinstitute.org/status"));

  assert.equal(resolveSlug("non-existent-route"), null);
});
