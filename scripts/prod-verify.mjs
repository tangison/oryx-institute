/* Production verification pass for oryxinstitute.org
   Rounds covered: floating header on hero, language in menu,
   current offers, imagery, console errors, overflow at 3 viewports. */
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { chromium } from "playwright";

const BASE = (process.env.BASE || "http://localhost:3000").replace(/\/$/, "");
const OUT = process.env.OUT_DIR || path.join(os.tmpdir(), "oryx-audit");
fs.mkdirSync(OUT, { recursive: true });

const routes = [
  "",
  "about",
  "institutions",
  "thanks",
  "tangi",
  "apply",
  "brand",
  "careers",
  "blog",
  "contact",
  "faq",
  "research",
  "practice",
  "ventures",
  "register",
  "status",
  "links",
];
const viewports = [
  { name: "desktop", width: 1440, height: 900 },
  { name: "tablet", width: 768, height: 1024 },
  { name: "mobile", width: 390, height: 844 },
];

const problems = [];
let checks = 0;
const ok = (cond, label) => {
  checks++;
  if (!cond) problems.push(label);
};

let browser = null;
try {
  browser = await chromium.launch();
} catch {
  browser = null;
}

if (browser) {
  for (const vp of viewports) {
    const ctx = await browser.newContext({ viewport: { width: vp.width, height: vp.height } });
    const page = await ctx.newPage();
    const errors = [];
    page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
    page.on("pageerror", (e) => errors.push(String(e)));

    for (const r of routes) {
      const url = `${BASE}/${r}`.replace(/\/$/, "") || `${BASE}/`;
      try {
        await page.goto(url, { waitUntil: "networkidle", timeout: 45000 });
      } catch {
        await page.goto(url, { waitUntil: "load", timeout: 45000 });
      }
      await page.waitForTimeout(300);

      const tag = `${vp.name} /${r}`;

      /* 1. zero console errors */
      ok(errors.length === 0, `${tag}: console errors ${JSON.stringify(errors.slice(0, 2))}`);
      errors.length = 0;

      /* 2. no horizontal overflow */
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth
      );
      ok(overflow <= 0, `${tag}: horizontal overflow ${overflow}px`);

      if (r === "") {
        /* 3. header flush at the top edge */
        const barTop = await page.evaluate(() =>
          Math.round(document.querySelector("header")?.getBoundingClientRect().top ?? -999)
        );
        ok(barTop === 0, `${tag}: header top ${barTop}px, must be 0`);

        /* 4. hero field runs behind the bar (bar overlaps hero container) */
        const heroRect = await page.evaluate(() => {
          const h = document.querySelector("main section, main [class*='hero'], main > *");
          return h ? h.getBoundingClientRect().top : null;
        });
        ok(heroRect !== null && heroRect <= 0, `${tag}: hero top ${heroRect}px, must reach y<=0 behind bar`);

        /* 5. language toggle NOT in the visible top bar */
        const barText = await page.evaluate(
          () => document.querySelector(".header-bar")?.innerText ?? ""
        );
        ok(!/afrikaans|english/i.test(barText), `${tag}: language words found in bar: ${barText.slice(0, 60)}`);

        /* 6. current offers render on homepage */
        const offerCount = await page.evaluate(
          () => document.querySelectorAll("#what-runs .ledger-row").length
        );
        ok(offerCount >= 2, `${tag}: offers found ${offerCount}, need >=2`);

        await page.screenshot({ path: path.join(OUT, `prod-home-${vp.name}.png`), fullPage: false });

        /* 7. menu opens: language switch inside, no live Windhoek clock */
        const menuBtn = page.locator("header label.menu-summary").first();
        if (await menuBtn.count()) {
          await menuBtn.click();
          await page.waitForTimeout(400);
          const menuText = await page.evaluate(
            () => document.querySelector("#site-menu-drawer")?.innerText ?? ""
          );
          ok(/afrikaans/i.test(menuText), `${tag}: menu lacks Afrikaans switch`);
          ok(!/\d{2}:\d{2}\s*CAT/i.test(menuText), `${tag}: menu still contains live clock`);
          await page.screenshot({ path: path.join(OUT, `prod-menu-${vp.name}.png`) });
          await page.keyboard.press("Escape");
          await page.waitForTimeout(300);
        } else {
          ok(false, `${tag}: no menu button found`);
        }
      }

      /* 8. all loaded images have non-zero naturalWidth */
      const badImgs = await page.evaluate(() =>
        Array.from(document.querySelectorAll("img"))
          .filter((i) => i.complete && i.naturalWidth === 0)
          .map((i) => i.getAttribute("src")?.slice(0, 80))
      );
      ok(badImgs.length === 0, `${tag}: broken images ${JSON.stringify(badImgs.slice(0, 3))}`);
    }
    await ctx.close();
  }

  /* 9. desktop-only: search affordance in the bar */
  {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const page = await ctx.newPage();
    await page.goto(`${BASE}/`, { waitUntil: "load" });
    const searchBtn = page.locator("header button[aria-label*='earch' i], header .search-trigger").first();
    ok((await searchBtn.count()) > 0, "desktop: no search affordance in bar");
    if (await searchBtn.count()) {
      await searchBtn.click().catch(() => {});
      await page.waitForTimeout(400);
      await page.screenshot({ path: path.join(OUT, "prod-search.png") });
    }
    await ctx.close();
  }

  await browser.close();
} else {
  for (const r of routes) {
    for (const prefix of ["", "/af"]) {
      const routePath = `${prefix}/${r}`.replace(/\/$/, "") || "/";
      const res = await fetch(`${BASE}${routePath}`);
      const html = await res.text();
      const tag = `http ${routePath}`;

      ok(res.status === 200, `${tag}: status ${res.status}`);
      ok(
        html.includes(prefix === "/af" ? '<html lang="af-NA"' : '<html lang="en"'),
        `${tag}: html lang mismatch`
      );
      ok(html.includes('class="site-header"'), `${tag}: missing .site-header`);
      ok(html.includes('class="menu-summary"'), `${tag}: missing .menu-summary`);
      ok(html.includes('class="search-trigger"'), `${tag}: missing .search-trigger`);
      ok(!html.includes("var(--line)"), `${tag}: undefined var(--line)`);
      ok(!html.includes("var(--mist)"), `${tag}: undefined var(--mist)`);
      ok(!html.includes("var(--ink-muted)"), `${tag}: undefined var(--ink-muted)`);
      const visibleText = html
        .replace(/<script[\s\S]*?<\/script>/gi, "")
        .replace(/<style[\s\S]*?<\/style>/gi, "")
        .replace(/<[^>]+>/g, " ");
      ok(!/[—–]/.test(visibleText), `${tag}: contains em/en dash in visible copy`);

      if (r === "") {
        ok(html.includes('id="what-runs"'), `${tag}: missing #what-runs offers section`);
        ok(html.includes("eyebrow--ink"), `${tag}: menu language eyebrow not set to eyebrow--ink`);
        ok(!/\d{2}:\d{2}\s*CAT/.test(visibleText), `${tag}: live clock still present`);
      }

      if (r !== "") {
        ok(html.includes('"@type":"BreadcrumbList"'), `${tag}: missing BreadcrumbList JSON-LD`);
        ok(!html.includes('"https://www.oryxinstitute.org/legal"'), `${tag}: contains 404 /legal breadcrumb`);
        ok(!html.includes('"https://www.oryxinstitute.org/af/legal"'), `${tag}: contains 404 /af/legal breadcrumb`);
      }
    }
  }
}

console.log(`CHECKS: ${checks}, PROBLEMS: ${problems.length}`);
problems.forEach((p) => console.log("  ✗ " + p));
if (problems.length) process.exit(1);
console.log("  all green");
