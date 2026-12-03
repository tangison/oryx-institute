/**
 * Visual QA: screenshots of every page plus the pinned states
 * (engines cross-fade, practice peak scrim, close CTA scrim).
 */
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { chromium } from "playwright";

const BASE = (process.env.BASE || "http://localhost:3000").replace(/\/$/, "");
const OUT = process.env.OUT_DIR || path.join(os.tmpdir(), "oryx-audit");
fs.mkdirSync(OUT, { recursive: true });

const browser = await chromium.launch();

async function shots(viewport, tag, isMobile = false) {
  const ctx = await browser.newContext({ viewport, hasTouch: isMobile, isMobile });
  const page = await ctx.newPage();

  await page.goto(`${BASE}/`, { waitUntil: "load" });
  await page.mouse.wheel(0, 200);
  await page.waitForTimeout(600);

  const pins = await page.$$eval('[data-sc-act="pin"]', (acts) =>
    acts.map((a) => {
      const r = a.getBoundingClientRect();
      return { top: r.top + window.scrollY, h: r.height };
    })
  );

  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(300);
  await page.screenshot({ path: path.join(OUT, `fix-${tag}-hero.png`) });

  if (pins[0]) {
    await page.evaluate((y) => window.scrollTo(0, y), pins[0].top + pins[0].h * 0.5);
    await page.waitForTimeout(400);
    await page.screenshot({ path: path.join(OUT, `fix-${tag}-engines-mid.png`) });

    await page.evaluate((y) => window.scrollTo(0, y), pins[0].top + pins[0].h * 0.88);
    await page.waitForTimeout(400);
    await page.screenshot({ path: path.join(OUT, `fix-${tag}-engines-end.png`) });
  }

  if (pins[1]) {
    await page.evaluate((y) => window.scrollTo(0, y), pins[1].top + pins[1].h * 0.35);
    await page.waitForTimeout(400);
    await page.screenshot({ path: path.join(OUT, `fix-${tag}-practice-peak.png`) });
  }

  const offersY = await page.$eval("#what-runs", (el) => el.getBoundingClientRect().top + window.scrollY);
  await page.evaluate((y) => window.scrollTo(0, y - 60), offersY);
  await page.waitForTimeout(400);
  await page.screenshot({ path: path.join(OUT, `fix-${tag}-offers.png`) });

  if (pins[2]) {
    await page.evaluate((y) => window.scrollTo(0, y), pins[2].top + pins[2].h * 0.3);
    await page.waitForTimeout(400);
    await page.screenshot({ path: path.join(OUT, `fix-${tag}-close.png`) });
  }

  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await page.waitForTimeout(400);
  await page.screenshot({ path: path.join(OUT, `fix-${tag}-footer.png`) });

  await ctx.close();
}

await shots({ width: 1440, height: 900 }, "desktop");

const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const page = await ctx.newPage();
for (const r of [
  "/",
  "/practice",
  "/register",
  "/ventures",
  "/about",
  "/institutions",
  "/thanks",
  "/tangi",
  "/careers",
  "/blog",
  "/research",
  "/status",
  "/links",
  "/contact",
  "/faq",
  "/apply",
  "/legal/privacy",
]) {
  await page.goto(`${BASE}${r}`, { waitUntil: "load" });
  await page.mouse.wheel(0, 300);
  await page.waitForTimeout(600);
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(200);
  const name = r === "/" ? "home" : r.replaceAll("/", "-").replace(/^-/, "");
  await page.screenshot({ path: path.join(OUT, `fix-page-${name}.png`), fullPage: true });
  console.log("shot", r);
}
await ctx.close();

await shots({ width: 390, height: 844 }, "mobile", true);

await browser.close();
console.log("done ->", OUT);
