/**
 * Automated slice of the Veteran's Gauntlet (BUILD_PROMPT.md / badman §6):
 * - JS disabled: page renders, primary action (tel/contact links) present
 * - 320px width + landscape phone: layout doesn't produce horizontal scroll
 * - console errors across all public pages
 * Usage: node scripts/gauntlet.mjs
 */
import { chromium } from "playwright";

const base = process.env.SHOT_BASE ?? "http://localhost:3000";
const pages = ["/", "/services", "/landlords", "/about", "/projects", "/contact", "/privacy"];
const failures = [];

const browser = await chromium.launch();

// ---- 1. JS disabled ----
{
  const ctx = await browser.newContext({ javaScriptEnabled: false });
  const page = await ctx.newPage();
  await page.goto(base + "/", { waitUntil: "load" });
  const h1 = await page.locator("h1").first().textContent();
  if (!h1 || h1.trim().length === 0) failures.push("JS-off: home h1 missing");
  const navLinks = await page.locator("header nav a").count();
  if (navLinks < 5) failures.push(`JS-off: expected 5+ nav links, got ${navLinks}`);
  await page.goto(base + "/contact", { waitUntil: "load" });
  const action = await page.locator("a[href^='tel:'], a[href='/contact'], form[action='/api/enquiry']").count();
  if (action === 0) failures.push("JS-off: no primary action on /contact");
  // reveal elements must be visible without JS (no opacity:0 stuck states)
  const hidden = await page
    .locator("[data-reveal]")
    .evaluateAll((els) => els.filter((el) => getComputedStyle(el).opacity === "0").length);
  if (hidden > 0) failures.push(`JS-off: ${hidden} data-reveal elements invisible (reveal CSS not motion-gated?)`);
  console.log("JS-off checks done");
  await ctx.close();
}

// ---- 2. tiny + landscape viewports: no horizontal overflow ----
for (const [label, viewport] of [
  ["320px", { width: 320, height: 700 }],
  ["landscape", { width: 844, height: 390 }],
]) {
  const page = await browser.newPage({ viewport });
  for (const path of pages) {
    await page.goto(base + path, { waitUntil: "networkidle" });
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    if (overflow > 1) failures.push(`${label}: ${path} horizontal overflow ${overflow}px`);
  }
  await page.goto(base + "/", { waitUntil: "networkidle" });
  await page.screenshot({ path: `.screenshots/gauntlet-home-${label.replace("px", "")}.png`, fullPage: false });
  await page.close();
  console.log(`${label} sweep done`);
}

// ---- 3. console errors ----
{
  const page = await browser.newPage();
  const errors = [];
  page.on("console", (msg) => {
    if (msg.type() === "error") errors.push(`${page.url()}: ${msg.text()}`);
  });
  page.on("pageerror", (err) => errors.push(`${page.url()}: ${err.message}`));
  for (const path of pages) {
    await page.goto(base + path, { waitUntil: "networkidle" });
  }
  // 404 page fetches may 404 by design; ignore network 404 of the page itself
  const real = errors.filter((e) => !e.includes("favicon"));
  if (real.length > 0) failures.push(...real.map((e) => `console: ${e}`));
  await page.close();
  console.log("console sweep done");
}

await browser.close();

if (failures.length) {
  console.log("\nFAILURES:");
  for (const f of failures) console.log(" - " + f);
  process.exit(1);
} else {
  console.log("\nAll gauntlet checks passed.");
}
