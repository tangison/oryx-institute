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
  const currentRoutes = [
    "/",
    "/af",
    "/ventures",
    "/af/ventures",
    "/research",
    "/af/research",
    "/practice",
    "/af/practice",
    "/enquire",
    "/af/enquire",
    "/ventures/corner-spa",
    "/af/ventures/corner-spa",
    "/blog",
    "/af/blog",
    "/blog/corner-spa",
    "/af/blog/corner-spa",
    "/faq",
    "/af/faq",
  ];

  for (const route of currentRoutes) {
    const response = await page.goto(`${base}${route}`, { waitUntil: "domcontentloaded" });
    assert.equal(response?.status(), 200, `${route} should load`);
  }

  await page.goto(`${base}/`, { waitUntil: "domcontentloaded" });
  await expectPrimaryNavigation(page);
  assert.equal(
    await page.locator("h1").innerText(),
    "Oryx Institute. Learn in a real business, not just about one."
  );
  const footer = page.locator(".site-footer");
  await assertVisibleText(footer, "Oryx Institute");
  await assertVisibleText(footer, "Windhoek, Namibia");
  await assertVisibleText(
    footer,
    "Oryx is working toward NTA registration. We do not offer accredited qualifications yet."
  );
  assert.equal(await footer.locator('a[href="mailto:info@oryxinstitute.org"]').count(), 1);
  assert.equal(await footer.locator('a[href="https://wa.me/264836764338"]').count(), 1);

  const redirects = [
    ["/apply", "/enquire"],
    ["/apply/it", "/enquire"],
    ["/af/apply", "/af/enquire"],
    ["/af/apply/it", "/af/enquire"],
    ["/corner-spa", "/ventures/corner-spa"],
    ["/af/corner-spa", "/af/ventures/corner-spa"],
    ["/careers", "/enquire"],
    ["/af/careers", "/af/enquire"],
    ["/contact", "/enquire"],
    ["/af/contact", "/af/enquire"],
  ];
  for (const [route, destination] of redirects) {
    const response = await page.request.get(`${base}${route}`, { maxRedirects: 0 });
    assert.equal(response.status(), 308, `${route} should permanently redirect`);
    assert.equal(response.headers().location, destination, `${route} destination`);
  }

  for (const route of ["/md", "/md/about", "/resources", "/practice/safety-officer-course"]) {
    const response = await page.request.get(`${base}${route}`, { maxRedirects: 0 });
    assert.equal(response.status(), 410, `${route} should remain retired`);
  }

  const sitemapResponse = await page.request.get(`${base}/sitemap.xml`);
  assert.equal(sitemapResponse.status(), 200, "sitemap should load");
  const sitemap = await sitemapResponse.text();
  assert.match(sitemap, /https:\/\/www\.oryxinstitute\.org\/enquire/);
  assert.match(sitemap, /https:\/\/www\.oryxinstitute\.org\/ventures\/corner-spa/);
  assert.match(sitemap, /https:\/\/www\.oryxinstitute\.org\/blog\/corner-spa/);
  assert.doesNotMatch(sitemap, /\/apply(?:<|\/)/);
  assert.doesNotMatch(sitemap, /\/careers(?:<|\/)/);

  await page.goto(`${base}/enquire`, { waitUntil: "domcontentloaded" });
  assert.equal(await page.locator("#enquiry-name").count(), 1);
  assert.equal(await page.locator("#enquiry-contact").count(), 1);
  assert.equal(await page.locator("#enquiry-topic").count(), 1);
  assert.equal(await page.locator("#enquiry-message").getAttribute("maxlength"), "1200");
  await page.locator("#enquiry-name").fill("Test Visitor");
  await page.locator("#enquiry-contact").fill("visitor@example.com");
  await page.locator("#enquiry-message").fill("Please send information about practice camps.");

  await page.goto(`${base}/ventures/corner-spa`, { waitUntil: "domcontentloaded" });
  await assertVisibleText(page.locator("main"), "The menu has four massages, two nail treatments and six waxing services.");
  const spaLink = page.getByRole("link", { name: /Open Corner Spa/ });
  assert.equal(await spaLink.getAttribute("href"), "https://spa.mendozer.com");
  assert.equal(await spaLink.getAttribute("target"), "_blank");

  assert.deepEqual(errors, [], "no uncaught browser errors");
  console.log("Browser smoke checks passed.");
} catch (error) {
  const message = error instanceof Error ? error.message : String(error);
  console.error(`::error file=scripts/smoke-round.mjs,line=1::${message}`);
  throw error;
} finally {
  await browser.close();
}

async function assertVisibleText(locator, text) {
  assert.match(await locator.textContent(), new RegExp(escapeRegExp(text)));
}

async function expectPrimaryNavigation(page) {
  const labels = await page.locator(".nav-links a").allTextContents();
  assert.deepEqual(labels.map((label) => label.trim()), ["Ventures", "Research", "Practice", "Enquire"]);
}

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
