import { chromium } from "playwright-core";
const CHROME = process.env.CHROME || "/home/mrtfff/.cache/ms-playwright/chromium-1248/chrome-linux64/chrome";
const URL = process.env.URL || "http://localhost:4174/";
const browser = await chromium.launch({ executablePath: CHROME, args: ["--no-sandbox"] });
const page = await browser.newPage({ viewport: { width: 430, height: 900 } });
const errors = [];
page.on("console", m => m.type() === "error" && errors.push(m.text()));
page.on("pageerror", e => errors.push(e.message));
await page.goto(URL, { waitUntil: "domcontentloaded" });
await page.waitForTimeout(700);
await page.getByRole("button", { name: /^Devam$/ }).click();
await page.getByRole("button", { name: /^Devam$/ }).click();
await page.locator("#nick").fill("Test");
await page.getByRole("button", { name: /^Başla$/ }).click();
await page.waitForSelector(".map-canvas");
await page.waitForTimeout(4500);

const measure = () => page.evaluate(() => {
  const m = window.__egeMap;
  const cr = m.getContainer().getBoundingClientRect();
  const els = [...document.querySelectorAll(".ege-marker")].filter((el) => el.style.display !== "none" && el.getBoundingClientRect().width > 0);
  let max = 0, worst = null;
  for (const el of els) {
    const lng = Number(el.dataset.lng), lat = Number(el.dataset.lat);
    const p = m.project([lng, lat]);
    const r = el.getBoundingClientRect();
    const dx = r.left + r.width / 2 - cr.left - p.x;
    const dy = r.top + r.height / 2 - cr.top - p.y;
    const d = Math.hypot(dx, dy);
    if (d > max) { max = d; worst = { id: el.dataset.poi, dx: +dx.toFixed(2), dy: +dy.toFixed(2) }; }
  }
  let minGap = Infinity;
  for (let i = 0; i < els.length; i++) {
    const a = els[i].getBoundingClientRect();
    for (let j = i + 1; j < els.length; j++) {
      const b = els[j].getBoundingClientRect();
      const d = Math.hypot(a.left - b.left, a.top - b.top);
      if (d < minGap) minGap = d;
    }
  }
  return { visible: els.length, max: +max.toFixed(2), minGap: +minGap.toFixed(1), worst };
});
console.log("zoom 15:", await measure());
await page.evaluate(() => window.__egeMap.easeTo({ zoom: 17, duration: 900 }));
await page.waitForTimeout(120);
console.log("zoom 17 during:", await measure());
await page.waitForTimeout(1100);
console.log("zoom 17 settled:", await measure());
await page.screenshot({ path: "/tmp/opencode/ege/markers-zoom17.png" });
console.log("ERRORS", JSON.stringify(errors));
await browser.close();
