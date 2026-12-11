import { chromium } from "playwright-core";
import fs from "node:fs";
const pois = JSON.parse(fs.readFileSync("src/data/content.json", "utf8")).pois;
const needBuilding = new Set(["faculty","myo","institute","library","dorm","health","admin"]);
const browser = await chromium.launch({ executablePath: "/home/mrtfff/.cache/ms-playwright/chromium-1248/chrome-linux64/chrome", args:["--no-sandbox"] });
const page = await browser.newPage({ viewport:{width:430,height:900} });
await page.goto("http://localhost:4174/", {waitUntil:"domcontentloaded"});
await page.waitForTimeout(700);
await page.getByRole("button",{name:/^Devam$/}).click();
await page.getByRole("button",{name:/^Devam$/}).click();
await page.locator("#nick").fill("Test");
await page.getByRole("button",{name:/^Başla$/}).click();
await page.waitForTimeout(4500);
let flags = [];
for (const p of pois) {
  await page.evaluate(({lng,lat}) => window.__egeMap.jumpTo({center:[lng,lat], zoom:18}), p);
  await page.waitForTimeout(450);
  const r = await page.evaluate(({lng,lat}) => {
    const m = window.__egeMap;
    const f = m.queryRenderedFeatures(m.project([lng,lat]));
    return { building: f.some(x=>/building/i.test(x.layer.id)), layers: [...new Set(f.map(x=>x.layer.id))].slice(0,8) };
  }, p);
  const needs = needBuilding.has(p.category);
  if (needs && !r.building) flags.push({id:p.id,name:p.name.tr,cat:p.category,layers:r.layers});
  console.log(`${p.id}\t${needs? (r.building?"BUILDING":"NO-BUILDING") : "-"}\t${r.layers.join(",")}`);
}
console.log("FLAGS", JSON.stringify(flags,null,1));
await browser.close();
