import { chromium } from "playwright-core";
const browser = await chromium.launch({ executablePath: "/home/mrtfff/.cache/ms-playwright/chromium-1248/chrome-linux64/chrome", args:["--no-sandbox"] });
const page = await browser.newPage({ viewport:{width:430,height:900} });
await page.goto("http://localhost:4174/", {waitUntil:"domcontentloaded"});
await page.waitForTimeout(700);
await page.getByRole("button",{name:/^Devam$/}).click();
await page.getByRole("button",{name:/^Devam$/}).click();
await page.locator("#nick").fill("Test");
await page.getByRole("button",{name:/^Başla$/}).click();
await page.waitForTimeout(4500);
const ok = await page.evaluate(async () => {
  const m = window.__egeMap;
  const gj = await (await fetch("/campus-test.geojson")).json();
  m.getSource("campus").setData(gj);
  // compute bounds manually
  const coords = gj.features[0].geometry.coordinates[0];
  const lngs = coords.map(c=>c[0]), lats = coords.map(c=>c[1]);
  m.fitBounds([[Math.min(...lngs),Math.min(...lats)],[Math.max(...lngs),Math.max(...lats)]], {padding: 30, duration: 0});
  return {n:coords.length, minLng:Math.min(...lngs), maxLng:Math.max(...lngs), minLat:Math.min(...lats), maxLat:Math.max(...lats)};
});
console.log(ok);
await page.waitForTimeout(3500);
await page.screenshot({path:"/tmp/opencode/ege/campus-preview.png"});
// zoom in to edge
await page.evaluate(() => window.__egeMap.easeTo({center:[27.2265,38.4575], zoom:15.2, duration: 0}));
await page.waitForTimeout(3000);
await page.screenshot({path:"/tmp/opencode/ege/campus-preview-zoom.png"});
await browser.close();
