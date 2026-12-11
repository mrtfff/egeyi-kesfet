import { chromium } from "playwright-core";
const CHROME = process.env.CHROME || "/home/mrtfff/.cache/ms-playwright/chromium-1248/chrome-linux64/chrome";
const browser = await chromium.launch({ executablePath: CHROME, args: ["--no-sandbox"] });
const page = await browser.newPage({ viewport: { width: 430, height: 900 } });
await page.goto("http://localhost:5173/", { waitUntil: "domcontentloaded" });
await page.waitForTimeout(700);
await page.getByRole("button", { name: /^Devam$/ }).click();
await page.getByRole("button", { name: /^Devam$/ }).click();
await page.locator("#nick").fill("Test");
await page.getByRole("button", { name: /^Başla$/ }).click();
await page.waitForSelector(".map-canvas");
await page.waitForTimeout(4500);
const data = await page.evaluate(() => {
  const m = window.__egeMap;
  const cr = m.getContainer().getBoundingClientRect();
  const out = [];
  for (const el of document.querySelectorAll(".ege-marker")) {
    const p = m.project([Number(el.dataset.lng), Number(el.dataset.lat)]);
    const r = el.getBoundingClientRect();
    out.push({
      id: el.dataset.poi,
      px: +(cr.left + p.x).toFixed(1),
      py: +(cr.top + p.y).toFixed(1),
      mx: +(r.left + r.width / 2).toFixed(1),
      my: +(r.top + r.height / 2).toFixed(1),
      dx: +(r.left + r.width / 2 - cr.left - p.x).toFixed(1),
      dy: +(r.top + r.height / 2 - cr.top - p.y).toFixed(1),
    });
  }
  return { cr: { left: cr.left, top: cr.top, w: cr.width, h: cr.height }, out };
});
console.log(JSON.stringify(data.cr));
for (const x of data.out.slice(0, 10)) console.log(JSON.stringify(x));
const max = Math.max(...data.out.map(x => Math.hypot(x.dx, x.dy)));
console.log("max corrected", max.toFixed(1));
await browser.close();
