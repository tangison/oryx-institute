import test from "node:test";
import assert from "node:assert/strict";
import {
  ACCESSIBILITY_SECTIONS,
  BRAND_SPECIMENS,
  FOOTER_GROUPS,
  SOCIAL_CHANNELS,
} from "../data/site";

test("FOOTER_GROUPS exposes 5 balanced thematic columns in both locales", () => {
  assert.equal(FOOTER_GROUPS.en.length, 5);
  assert.equal(FOOTER_GROUPS.af.length, 5);

  for (let i = 0; i < FOOTER_GROUPS.en.length; i += 1) {
    assert.ok(FOOTER_GROUPS.en[i].links.length >= 4);
    assert.equal(FOOTER_GROUPS.en[i].links.length, FOOTER_GROUPS.af[i].links.length);
  }
});

test("FOOTER_GROUPS prefixes internal Afrikaans routes with /af", () => {
  const internalAfLinks = FOOTER_GROUPS.af
    .flatMap((group) => group.links)
    .filter((link) => !link.external);

  assert.ok(internalAfLinks.length > 0);
  for (const link of internalAfLinks) {
    assert.ok(link.path.startsWith("/af"), `Expected /af prefix on ${link.path}`);
  }
});

test("BRAND_SPECIMENS stays concise and curated", () => {
  assert.equal(BRAND_SPECIMENS.length, 4);
});

test("SOCIAL_CHANNELS omit tracking query strings", () => {
  assert.ok(SOCIAL_CHANNELS.length > 0);
  for (const ch of SOCIAL_CHANNELS) {
    assert.equal(ch.href.includes("?"), false, `Unexpected query string in social URL: ${ch.href}`);
  }
});

test("ACCESSIBILITY_SECTIONS exist in both English and Afrikaans", () => {
  assert.ok(ACCESSIBILITY_SECTIONS.en.length >= 3);
  assert.ok(ACCESSIBILITY_SECTIONS.af.length >= 3);
});
