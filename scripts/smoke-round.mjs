/**
 * Browser smoke checks against a running production build.
 * Usage: node scripts/smoke-round.mjs [baseURL]
 */
import assert from "node:assert/strict";
import { chromium } from "playwright";

const base = process.argv[2] || "http://localhost:3117";
const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
const errors = [];
page.on("pageerror", (error) => errors.push(error.message));

try {
  for (const route of ["/", "/af", "/careers", "/af/careers", "/apply"]) {
    const response = await page.goto(`${base}${route}`, { waitUntil: "domcontentloaded" });
    assert.equal(response?.status(), 200, `${route} should load`);
  }

  await page.goto(`${base}/careers`, { waitUntil: "domcontentloaded" });
  const careersText = (await page.locator("body").innerText()).toLowerCase();
  assert.match(careersText, /no vacancies are currently open/);
  assert.match(careersText, /not accepting applications/);
  assert.equal(await page.locator('a[href^="mailto:vacancies@"]').count(), 0);

  await page.goto(`${base}/af/careers`, { waitUntil: "domcontentloaded" });
  const afCareersText = (await page.locator("body").innerText()).toLowerCase();
  assert.match(afCareersText, /geen vakatures is tans oop/);
  assert.match(afCareersText, /aanvaar tans nie aansoeke/);
  assert.equal(await page.locator('a[href^="mailto:vacancies@"]').count(), 0);

  const oldRole = await page.request.get(`${base}/careers/centre-manager`, { maxRedirects: 0 });
  assert.equal(oldRole.status(), 308, "expired role URLs permanently redirect");
  assert.match(oldRole.headers().location ?? "", /\/careers$/);
  const oldAfRole = await page.request.get(`${base}/af/careers/centre-manager`, { maxRedirects: 0 });
  assert.equal(oldAfRole.status(), 308, "Afrikaans expired role URLs permanently redirect");
  assert.match(oldAfRole.headers().location ?? "", /\/af\/careers$/);

  const sitemapResponse = await page.request.get(`${base}/sitemap.xml`);
  assert.equal(sitemapResponse.status(), 200, "sitemap should load");
  const sitemap = await sitemapResponse.text();
  assert.doesNotMatch(sitemap, /\/careers\//);
  assert.match(sitemap, /https:\/\/www\.oryxinstitute\.org\/careers/);

  const shelfResponse = await page.request.get(`${base}/md`);
  assert.equal(shelfResponse.status(), 200, "markdown shelf should load");
  const shelf = await shelfResponse.text();
  assert.match(shelf, /no vacancies are currently open/i);
  assert.doesNotMatch(shelf, /\/md\/careers\//);
  const oldMarkdownRole = await page.request.get(`${base}/md/careers/centre-manager`, { maxRedirects: 0 });
  assert.ok([308, 404].includes(oldMarkdownRole.status()), "old Markdown role URLs are no longer published");
  if (oldMarkdownRole.status() === 308) {
    assert.match(oldMarkdownRole.headers().location ?? "", /\/careers$/);
  }

  await page.goto(`${base}/`, { waitUntil: "domcontentloaded" });
  await page.getByRole("button", { name: "Search" }).click();
  await page.getByRole("searchbox", { name: "Search" }).fill("Centre Manager");
  await page.locator(".search-empty:not(.search-hint)").waitFor({ state: "visible" });
  assert.equal(await page.locator('a[href^="/careers/"]').count(), 0);

  await page.addInitScript(() => {
    const nativeClick = HTMLAnchorElement.prototype.click;
    HTMLAnchorElement.prototype.click = function () {
      if (this.dataset.mailto) {
        window.__preparedMailto = this.href;
        return;
      }
      nativeClick.call(this);
    };
  });
  await page.goto(`${base}/apply`, { waitUntil: "domcontentloaded" });
  const message = page.locator("#af-message");
  assert.equal(await message.getAttribute("maxlength"), "1200");
  await page.locator("#af-name").fill("Test Visitor");
  await page.locator("#af-contact").fill("visitor@example.com");
  await message.fill("Please send information about current research.");
  await page.locator('form button[type="submit"]').click();
  const prepared = await page.evaluate(() => window.__preparedMailto ?? "");
  assert.match(prepared, /^mailto:info@oryxinstitute\.org\?/);
  assert.match(prepared, /Please%20send%20information/);

  const spaResponse = await page.goto(`${base}/ventures/corner-spa`, { waitUntil: "domcontentloaded" });
  assert.equal(spaResponse?.status(), 200, "Corner Spa page should load");
  const csp = spaResponse.headers()["content-security-policy"] ?? "";
  assert.match(csp, /frame-src[^;]*https:\/\/spa\.mendozer\.com/);
  assert.equal(spaResponse.headers()["x-frame-options"], undefined);
  await page.getByRole("button", { name: "Load the Corner Spa counter" }).click();
  await page.locator('iframe[src="https://spa.mendozer.com/"]').waitFor({ state: "attached" });

  assert.deepEqual(errors, [], "no uncaught browser errors");
  console.log("Browser smoke checks passed.");
} finally {
  await browser.close();
}
