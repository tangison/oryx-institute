import assert from "node:assert/strict";
import test from "node:test";
import { buildIndex, searchIndex } from "../src/lib/search-index.ts";

test("buildIndex includes core routes and comparison institutions in English and Afrikaans", () => {
  const en = buildIndex("en");
  const af = buildIndex("af");

  assert.ok(en.some((entry) => entry.href === "/institutions"));
  assert.ok(en.some((entry) => entry.href === "/institutions/nust"));
  assert.ok(en.some((entry) => entry.href === "/tangi"));
  assert.ok(af.some((entry) => entry.href === "/af/institutions"));
  assert.ok(af.some((entry) => entry.href === "/af/tangi"));
});

test("searchIndex ranks exact and prefix title matches first and ignores 1-char queries", () => {
  const en = buildIndex("en");
  assert.deepEqual(searchIndex(en, "a"), []);

  const results = searchIndex(en, "tangi");
  assert.ok(results.length > 0);
  assert.equal(results[0].href, "/tangi");
});
