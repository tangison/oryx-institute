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
    "/practice/safety-officer-course",
    "/af/practice/safety-officer-course",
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
    "/about",
    "/af/about",
    "/apply",
    "/af/apply",
    "/careers",
    "/af/careers",
    "/contact",
    "/af/contact",
    "/register",
    "/af/register",
    "/status",
    "/af/status",
    "/links",
    "/af/links",
    "/legal/privacy",
    "/af/legal/privacy",
    "/legal/terms",
    "/af/legal/terms",
  ];

  for (const route of currentRoutes) {
    const response = await page.goto(`${base}${route}`, { waitUntil: "domcontentloaded" });
    assert.equal(response?.status(), 200, `${route} should load`);
    await assertFooter(page.locator(".site-footer"), route.startsWith("/af") ? "af" : "en", route);
  }

  await page.goto(`${base}/`, { waitUntil: "domcontentloaded" });
  await expectPrimaryNavigation(page, ["Ventures", "Research", "Practice", "Enquire"]);
  assert.equal(
    await page.locator("h1").innerText(),
    "Oryx Institute. Learn in a real business, not just about one.",
    "English home H1",
  );
  await clickPrimaryNavigation(page, "/", ["/ventures", "/research", "/practice", "/enquire"]);
  await page.goto(`${base}/af`, { waitUntil: "domcontentloaded" });
  await expectPrimaryNavigation(page, ["Ondernemings", "Navorsing", "Praktyk", "Doen navraag"]);
  await clickPrimaryNavigation(page, "/af", ["/af/ventures", "/af/research", "/af/practice", "/af/enquire"]);

  for (const route of currentRoutes) {
    await clickMainLinks(page, route);
  }
  const redirects = [
    ["/corner-spa", "/ventures/corner-spa"],
    ["/af/corner-spa", "/af/ventures/corner-spa"],
    ["/institutions/unam", "/"],
    ["/af/institutions/unam", "/af"],
  ];
  for (const [route, destination] of redirects) {
    const response = await page.request.get(`${base}${route}`, { maxRedirects: 0 });
    assert.equal(response.status(), 308, `${route} should permanently redirect`);
    assert.equal(response.headers().location, destination, `${route} destination`);
  }

  for (const route of ["/md", "/md/about", "/resources", "/about/staff"]) {
    const response = await page.request.get(`${base}${route}`, { maxRedirects: 0 });
    assert.equal(response.status(), 410, `${route} should remain retired`);
  }

  const sitemapResponse = await page.request.get(`${base}/sitemap.xml`);
  assert.equal(sitemapResponse.status(), 200, "sitemap should load");
  const sitemap = await sitemapResponse.text();
  assert.match(sitemap, /https:\/\/www\.oryxinstitute\.org\/enquire/);
  assert.match(sitemap, /https:\/\/www\.oryxinstitute\.org\/ventures\/corner-spa/);
  assert.match(sitemap, /https:\/\/www\.oryxinstitute\.org\/blog\/corner-spa/);
  assert.match(sitemap, /https:\/\/www\.oryxinstitute\.org\/practice\/safety-officer-course/);
  assert.match(sitemap, /https:\/\/www\.oryxinstitute\.org\/apply/);
  assert.match(sitemap, /https:\/\/www\.oryxinstitute\.org\/careers/);
  assert.match(sitemap, /https:\/\/www\.oryxinstitute\.org\/legal\/privacy/);

  await page.goto(`${base}/enquire`, { waitUntil: "domcontentloaded" });
  assert.equal(await page.locator("#enquiry-name").count(), 1, "English enquiry name field");
  assert.equal(await page.locator("#enquiry-contact").count(), 1, "English enquiry contact field");
  assert.equal(await page.locator("#enquiry-topic").count(), 1, "English enquiry topic field");
  assert.equal(await page.locator("#enquiry-message").getAttribute("maxlength"), "1200", "English enquiry message character limit");
  await assertVisibleText(page.locator("main"), "The form prepares an email. You choose whether to send it.");

  await page.goto(`${base}/af/enquire`, { waitUntil: "domcontentloaded" });
  await assertVisibleText(page.locator("main"), "Die vorm berei ’n e-pos voor. Jy kies of jy dit stuur.");
  await assertVisibleText(page.locator("main"), "Berei e-pos voor");

  await page.goto(`${base}/practice`, { waitUntil: "domcontentloaded" });
  await assertVisibleText(page.locator("main"), "You leave with the decision written down: what was decided, why, and what happens next.");
  await assertVisibleText(page.locator("main"), "National courses will give the theory when courses open.");

  await page.goto(`${base}/research`, { waitUntil: "domcontentloaded" });
  await assertVisibleText(page.locator("main"), "National courses will give the theory when courses open.");

  await page.goto(`${base}/practice/safety-officer-course`, { waitUntil: "domcontentloaded" });
  await assertVisibleText(page.locator("main"), "Not open / No enrolment yet");

  await page.goto(`${base}/af/faq`, { waitUntil: "domcontentloaded" });
  await assertVisibleText(page.locator("main"), "Wat is Oryx Institute?");
  await assertVisibleText(page.locator("main"), "Hoe doen ek navraag?");
  assert.doesNotMatch(await page.locator("main").innerText(), /What is Oryx Institute\?|How do I enquire\?/);

  await page.goto(`${base}/blog/corner-spa`, { waitUntil: "domcontentloaded" });
  assert.equal((await page.locator("main").innerText()).match(/Corner Spa is an operating Oryx Institute venture/g)?.length, 1, "English Corner Spa introduction appears once");

  await page.goto(`${base}/af/blog/corner-spa`, { waitUntil: "domcontentloaded" });
  assert.equal((await page.locator("main").innerText()).match(/Corner Spa is ’n bedrywige onderneming van Oryx Institute/g)?.length, 1, "Afrikaans Corner Spa introduction appears once");

  await page.goto(`${base}/ventures/corner-spa`, { waitUntil: "domcontentloaded" });
  await assertVisibleText(page.locator("main"), "The menu has four massages, two nail treatments and six waxing services.");
  const spaLink = page.getByRole("link", { name: /Open Corner Spa/ });
  assert.equal(await spaLink.getAttribute("href"), "https://spa.mendozer.com", "Corner Spa external CTA target");
  assert.equal(await spaLink.getAttribute("target"), "_blank", "Corner Spa external CTA opens separately");

  const notFound = await page.goto(`${base}/does-not-exist`, { waitUntil: "domcontentloaded" });
  assert.equal(notFound?.status(), 404, "unknown paths should return 404");
  await assertFooter(page.locator(".error-screen__footer"), "en", "/does-not-exist");

  const afNotFound = await page.goto(`${base}/af/does-not-exist`, { waitUntil: "domcontentloaded" });
  assert.equal(afNotFound?.status(), 404, "unknown Afrikaans paths should return 404");
  await assertFooter(page.locator(".error-screen__footer"), "af", "/af/does-not-exist");
  assert.doesNotMatch(await page.locator(".error-screen").textContent(), /This page is not here\.|Windhoek, Namibia|Oryx is working toward/);

  assert.deepEqual(errors, [], "no uncaught browser errors");
  console.log("Browser smoke checks passed.");
} catch (error) {
  const message = error instanceof Error ? error.message : String(error);
  console.error(`::error file=scripts/smoke-round.mjs,line=1::${message}`);
  throw error;
} finally {
  await browser.close();
}

async function assertFooter(locator, lang, route) {
  const copy = lang === "af"
    ? {
        place: "Oryx Institute · Windhoek, Namibië",
        status: "Oryx werk aan NTA-registrasie. Ons bied nog nie geakkrediteerde kwalifikasies aan nie.",
      }
    : {
        place: "Oryx Institute · Windhoek, Namibia",
        status: "Oryx is working toward NTA registration. We do not offer accredited qualifications yet.",
      };
  await assertVisibleText(locator, "Oryx Institute", `${route} footer`);
  await assertVisibleText(locator, copy.place, `${route} footer`);
  await assertVisibleText(locator, copy.status, `${route} footer`);
  assert.equal(await locator.locator('a[href="mailto:info@oryxinstitute.org"]').count(), 1, "footer email link");
  assert.equal(await locator.locator('a[href="https://wa.me/264836764338"]').count(), 1, "footer WhatsApp link");
}

async function assertVisibleText(locator, text, context = "page") {
  const actual = await locator.textContent();
  assert.match(actual, new RegExp(escapeRegExp(text)), `${context} visible text: ${text}`);
}

async function expectPrimaryNavigation(page, expectedLabels) {
  const labels = await page.locator(".nav-links a").allTextContents();
  assert.deepEqual(labels.map((label) => label.trim()), expectedLabels, "primary navigation labels");
  assert.equal(await page.locator('.nav-links a[href="/blog"]').count(), 0, "Blog must stay off the main navigation");
  assert.equal(await page.locator('.nav-links a[href="/faq"]').count(), 0, "FAQ must stay off the main navigation");
}

async function clickPrimaryNavigation(page, origin, destinations) {
  for (const destination of destinations) {
    await page.goto(`${base}${origin}`, { waitUntil: "domcontentloaded" });
    const link = page.locator(`.nav-links a[href="${destination}"]`);
    assert.equal(await link.count(), 1, `primary navigation link ${destination}`);
    await Promise.all([
      page.waitForURL(`${base}${destination}`),
      link.click(),
    ]);
  }
}

async function clickMainLinks(page, route) {
  await page.goto(`${base}${route}`, { waitUntil: "domcontentloaded" });
  const hrefs = await page.locator("main a[href^='/']").evaluateAll((links) =>
    [...new Set(links.map((link) => link.getAttribute("href")).filter((href) => href && !href.includes("#")))],
  );

  for (const href of hrefs) {
    await page.goto(`${base}${route}`, { waitUntil: "domcontentloaded" });
    const link = page.locator(`main a[href="${href}"]`).first();
    assert.equal(await link.count(), 1, `${route} CTA ${href}`);
    await Promise.all([
      page.waitForURL(`${base}${href}`),
      link.click(),
    ]);
  }
}

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
