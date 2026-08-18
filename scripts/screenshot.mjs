/**
 * Screenshot tool for the design critique loop (BUILD_PROMPT.md §8d).
 * Usage: node scripts/screenshot.mjs <path=/> [name]
 * Saves full-page desktop (1440) + mobile (390) shots to .screenshots/.
 */
import { chromium } from "playwright";
import { mkdirSync } from "node:fs";

const path = process.argv[2] ?? "/";
const name = process.argv[3] ?? (path === "/" ? "home" : path.replace(/\//g, "_").replace(/^_/, ""));
const base = process.env.SHOT_BASE ?? "http://localhost:3000";

mkdirSync(".screenshots", { recursive: true });

const browser = await chromium.launch();
for (const [label, viewport] of [
  ["desktop-1440", { width: 1440, height: 900 }],
  ["mobile-390", { width: 390, height: 844 }],
]) {
  const page = await browser.newPage({ viewport });
  await page.goto(base + path, { waitUntil: "networkidle" });
  // force reveals visible for full-page capture
  await page.evaluate(() => {
    document.querySelectorAll("[data-reveal]").forEach((el) => el.classList.add("is-visible"));
  });
  await page.waitForTimeout(700);
  const file = `.screenshots/${name}-${label}.png`;
  await page.screenshot({ path: file, fullPage: true });
  console.log(file);
  await page.close();
}
await browser.close();
