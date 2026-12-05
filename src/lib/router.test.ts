import test from "node:test";
import assert from "node:assert/strict";
import { isSameRoute, normalizePath, parseRoute, toLocalePath } from "./router";

test("normalizePath cleans trailing slashes and query strings", () => {
  assert.equal(normalizePath("/"), "/");
  assert.equal(normalizePath("/research/"), "/research");
  assert.equal(normalizePath("/research?x=1#notes"), "/research");
  assert.equal(normalizePath("/af/"), "/af");
});

test("parseRoute extracts locale and canonical basePath", () => {
  assert.deepEqual(parseRoute("/"), { locale: "en", basePath: "/", fullPath: "/" });
  assert.deepEqual(parseRoute("/af"), { locale: "af", basePath: "/", fullPath: "/af" });
  assert.deepEqual(parseRoute("/af/ventures/corner-spa"), {
    locale: "af",
    basePath: "/ventures/corner-spa",
    fullPath: "/af/ventures/corner-spa",
  });
});

test("toLocalePath switches cleanly between English and Afrikaans routes", () => {
  assert.equal(toLocalePath("/", "af"), "/af");
  assert.equal(toLocalePath("/research", "af"), "/af/research");
  assert.equal(toLocalePath("/af/research", "en"), "/research");
  assert.equal(toLocalePath("/af", "en"), "/");
});

test("isSameRoute matches normalized bilingual paths", () => {
  assert.equal(isSameRoute("/research/", "/research"), true);
  assert.equal(isSameRoute("/af/research", "/research"), false);
  assert.equal(isSameRoute("/af/research", "/af/research"), true);
});
