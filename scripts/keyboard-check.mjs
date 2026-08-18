/**
 * Keyboard/interaction sanity sweep (badman §6.4 / veteran gauntlet):
 * skip link first, visible focus, mobile menu toggles, slider arrows work,
 * heading outline reads like a table of contents.
 */
import { chromium } from "playwright";

const base = process.env.SHOT_BASE ?? "http://localhost:3001";
const failures = [];
const browser = await chromium.launch();

// ---- skip link + focus visibility on home ----
{
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto(base + "/", { waitUntil: "networkidle" });
  await page.keyboard.press("Tab");
  const first = await page.evaluate(() => document.activeElement?.textContent?.trim());
  if (first !== "Skip to content") failures.push(`first Tab lands on "${first}", not skip link`);
  await page.keyboard.press("Tab");
  const outline = await page.evaluate(() => {
    const el = document.activeElement;
    if (!el) return "";
    return getComputedStyle(el).outlineStyle;
  });
  if (outline === "none") failures.push("second Tab target has no visible outline");
  await page.close();
}

// ---- before/after slider keyboard ----
{
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto(base + "/projects", { waitUntil: "networkidle" });
  const slider = page.locator("input[type=range]").first();
  await slider.focus();
  const before = await slider.evaluate((el) => el.value);
  await page.keyboard.press("ArrowRight");
  await page.keyboard.press("ArrowRight");
  const after = await slider.evaluate((el) => el.value);
  if (Number(after) <= Number(before)) failures.push("slider does not respond to arrow keys");
  await page.close();
}

// ---- mobile menu toggle ----
{
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  await page.goto(base + "/", { waitUntil: "networkidle" });
  const burger = page.locator("button[aria-controls=mobile-menu]");
  await burger.click();
  if (!(await page.locator("#mobile-menu").isVisible())) failures.push("mobile menu did not open");
  const expanded = await burger.getAttribute("aria-expanded");
  if (expanded !== "true") failures.push("aria-expanded not updated on open");
  await page.locator("#mobile-menu a", { hasText: "Services" }).click();
  await page.waitForURL("**/services");
  // menu closes via opacity/inert (animated), not display:none
  const closed = await page
    .locator("#mobile-menu")
    .evaluate((el) => getComputedStyle(el).opacity === "0" && el.inert === true);
  if (!closed) failures.push("mobile menu stayed open after nav");
  await page.close();
}

// ---- heading outline per page ----
{
  const page = await browser.newPage();
  for (const path of ["/", "/services", "/landlords", "/about", "/projects", "/contact"]) {
    await page.goto(base + path, { waitUntil: "networkidle" });
    const h1s = await page.locator("h1").count();
    if (h1s !== 1) failures.push(`${path}: ${h1s} h1 elements (want exactly 1)`);
  }
  await page.close();
}

await browser.close();
if (failures.length) {
  console.log("FAILURES:");
  for (const f of failures) console.log(" - " + f);
  process.exit(1);
}
console.log("Keyboard/interaction checks passed.");
