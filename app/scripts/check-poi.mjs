import { chromium } from "playwright-core";
const ids = (process.env.IDS || "muhendislik,su").split(",");
const browser = await chromium.launch({ executablePath: "/home/mrtfff/.cache/ms-playwright/chromium-1248/chrome-linux64/chrome", args:["--no-sandbox"] });
const page = await browser.newPage({ viewport:{width:430,height:900} });
await page.goto("http://localhost:4174/", {waitUntil:"domcontentloaded"});
await page.waitForTimeout(700);
await page.getByRole("button",{name:/^Devam$/}).click();
await page.getByRole("button",{name:/^Devam$/}).click();
await page.locator("#nick").fill("Test");
await page.getByRole("button",{name:/^Başla$/}).click();
await page.waitForTimeout(4500);
for (const id of ids) {
  // read coords from DOM marker dataset
  const coords = await page.evaluate((id) => {
    const el = document.querySelector(`.ege-marker[data-poi="${id}"]`);
    return el ? { lng: Number(el.dataset.lng), lat: Number(el.dataset.lat) } : null;
  }, id);
  if (!coords) { console.log("no marker", id); continue; }
  await page.evaluate(({lng,lat}) => window.__egeMap.jumpTo({center:[lng,lat], zoom:18}), coords);
  await page.waitForTimeout(2500);
  const q = await page.evaluate(({lng,lat}) => {
    const m = window.__egeMap;
    const f = m.queryRenderedFeatures(m.project([lng,lat]));
    return { count: f.length, layers: [...new Set(f.map(x=>x.layer.id))].slice(0,10) };
  }, coords);
  console.log(id, coords, q);
  await page.screenshot({path:`/tmp/opencode/ege/poi-${id}.png`});
}
await browser.close();
