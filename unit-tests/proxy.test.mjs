import assert from "node:assert/strict";
import test from "node:test";
import { NextRequest } from "next/server";
import proxy from "../src/proxy.ts";

test("rewrites default English routes to /en/... while preserving query strings", () => {
  const req = new NextRequest("https://www.oryxinstitute.org/apply?offer=owners-desk", {
    headers: { host: "www.oryxinstitute.org" },
  });
  const res = proxy(req);
  assert.equal(res.headers.get("x-middleware-rewrite"), "https://www.oryxinstitute.org/en/apply?offer=owners-desk");
  assert.equal(res.headers.get("Content-Language"), "en");
  assert.equal(res.headers.get("X-Robots-Tag"), null);
});

test("passes Afrikaans routes through without rewriting and sets af-NA Content-Language", () => {
  const req = new NextRequest("https://www.oryxinstitute.org/af/practice", {
    headers: { host: "www.oryxinstitute.org" },
  });
  const res = proxy(req);
  assert.equal(res.headers.get("x-middleware-rewrite"), null);
  assert.equal(res.headers.get("Content-Language"), "af-NA");
});

test("permanently redirects Vercel preview aliases to canonical origin", () => {
  const req = new NextRequest("https://oryx-preview.vercel.app/research?ref=1", {
    headers: { host: "oryx-preview.vercel.app" },
  });
  const res = proxy(req);
  assert.equal(res.status, 308);
  assert.equal(res.headers.get("location"), "https://www.oryxinstitute.org/research?ref=1");
});

test("permanently redirects capitalized /Tangi and /af/Tangi to lowercase /tangi", () => {
  const reqEn = new NextRequest("https://www.oryxinstitute.org/Tangi?src=qr", {
    headers: { host: "www.oryxinstitute.org" },
  });
  const resEn = proxy(reqEn);
  assert.equal(resEn.status, 308);
  assert.equal(resEn.headers.get("location"), "https://www.oryxinstitute.org/tangi?src=qr");

  const reqAf = new NextRequest("https://www.oryxinstitute.org/af/Tangi", {
    headers: { host: "www.oryxinstitute.org" },
  });
  const resAf = proxy(reqAf);
  assert.equal(resAf.status, 308);
  assert.equal(resAf.headers.get("location"), "https://www.oryxinstitute.org/af/tangi");
});

test("returns 410 Gone for retired resource library and legacy course routes", () => {
  const req = new NextRequest("https://www.oryxinstitute.org/resources/guide", {
    headers: { host: "www.oryxinstitute.org" },
  });
  const res = proxy(req);
  assert.equal(res.status, 410);
  assert.equal(res.headers.get("X-Robots-Tag"), "noindex, nofollow");
});

test("marks markdown shelf routes as noindex, follow on production hosts", () => {
  const req = new NextRequest("https://www.oryxinstitute.org/md/about", {
    headers: { host: "www.oryxinstitute.org" },
  });
  const res = proxy(req);
  assert.equal(res.headers.get("X-Robots-Tag"), "noindex, follow");
});
