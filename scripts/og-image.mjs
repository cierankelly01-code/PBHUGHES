/**
 * Renders the OG share image (1200×630) — designed like an ad, not a
 * screenshot (BUILD_PROMPT.md §10). Re-run after changing fonts/copy:
 *   node scripts/og-image.mjs
 */
import { chromium } from "playwright";

const html = `<!doctype html>
<html><head><style>
  @import url('https://fonts.googleapis.com/css2?family=Besley:wght@700&family=Archivo:wght@500;600&display=swap');
  * { margin: 0; box-sizing: border-box; }
  body {
    width: 1200px; height: 630px; background: #0b1f33; color: #f6f2ea;
    font-family: Archivo, sans-serif; padding: 72px 80px;
    display: flex; flex-direction: column; justify-content: space-between;
    position: relative; overflow: hidden;
  }
  .rule { position:absolute; inset: 28px; border: 1px solid #24425f; pointer-events:none; }
  .kicker { font-size: 22px; font-weight: 600; letter-spacing: .22em; text-transform: uppercase; color: #a9bacb; }
  h1 { font-family: Besley, serif; font-size: 92px; font-weight: 700; letter-spacing: -0.02em; line-height: 1.02; max-width: 15ch; }
  .foot { display:flex; justify-content: space-between; align-items: flex-end; }
  .name { font-family: Besley, serif; font-size: 40px; font-weight: 700; }
  .sub { font-size: 20px; font-weight: 500; letter-spacing: .18em; text-transform: uppercase; color: #a9bacb; margin-top: 6px; }
  .badge { font-size: 22px; font-weight: 600; color: #a9bacb; text-align: right; line-height: 1.5; }
</style></head>
<body>
  <div class="rule"></div>
  <div>
    <p class="kicker">Family run · Solihull &amp; the West Midlands</p>
    <h1 style="margin-top:24px">Building and maintaining homes for 50 years.</h1>
  </div>
  <div class="foot">
    <div>
      <div class="name">P.&#8202;B.&nbsp;Hughes</div>
      <div class="sub">Complete Building Maintenance</div>
    </div>
    <div class="badge">Gas Safe registered<br/>Three generations</div>
  </div>
</body></html>`;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.setContent(html, { waitUntil: "networkidle" });
await page.waitForTimeout(500);
await page.screenshot({ path: "public/og.png" });
await browser.close();
console.log("public/og.png written");
