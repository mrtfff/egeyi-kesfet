import { chromium } from "playwright-core";
const browser = await chromium.launch({ executablePath: "/home/mrtfff/.cache/ms-playwright/chromium-1248/chrome-linux64/chrome", args:["--no-sandbox"] });
const page = await browser.newPage({ viewport:{width:430,height:900} });
page.on("dialog", d=>d.accept());
await page.goto("http://localhost:5175/", {waitUntil:"domcontentloaded"});
await page.waitForTimeout(800);
for (let i=0;i<3;i++){ console.log("step",i, (await page.locator(".onboard__body h1").innerText().catch(()=>"none"))); await page.getByRole("button",{name:/Devam|Başla/}).click(); await page.waitForTimeout(500); }
console.log("after", await page.locator(".onboard").count(), await page.locator(".map-canvas").count());
await page.waitForTimeout(3000);
console.log("header", await page.locator(".app-header .icon-btn").count());
await page.screenshot({path:"/tmp/opencode/ege/shots/dbg.png"});
await browser.close();
