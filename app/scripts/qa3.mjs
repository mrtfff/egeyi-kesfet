import { chromium } from "playwright-core";
import fs from "node:fs";

const CHROME = process.env.CHROME || "/home/mrtfff/.cache/ms-playwright/chromium-1248/chrome-linux64/chrome";
const URL = process.env.URL || "http://localhost:4174/";
const OUT = "/tmp/opencode/ege/shots";
fs.mkdirSync(OUT, { recursive: true });

const browser = await chromium.launch({ executablePath: CHROME, args: ["--no-sandbox", "--disable-dev-shm-usage"] });
const ctx = await browser.newContext({
  viewport: { width: 430, height: 900 },
  geolocation: { latitude: 38.45804, longitude: 27.228662 },
  permissions: ["geolocation"],
});
const page = await ctx.newPage();
const errors = [];
page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
page.on("pageerror", (e) => errors.push(e.message));

await page.goto(URL, { waitUntil: "domcontentloaded" });
await page.waitForTimeout(700);
await page.getByRole("button", { name: /^Devam$/ }).click();
await page.getByRole("button", { name: /^Devam$/ }).click();
await page.getByRole("button", { name: /Gerçek konum/ }).click();
await page.locator("#nick").fill("Test");
await page.getByRole("button", { name: /^Başla$/ }).click();
await page.waitForSelector(".map-canvas");
await page.waitForTimeout(6000);
console.log("user dot", await page.locator(".user-dot").count());
await page.screenshot({ path: `${OUT}/30-real-map.png` });

// select first marker and check CTA
await page.locator(".ege-marker:visible").first().click();
await page.waitForTimeout(500);
const cta = page.locator(".poi-sheet .btn").last();
console.log("cta disabled", await cta.isDisabled());
await page.screenshot({ path: `${OUT}/31-real-sheet.png` });
if (!(await cta.isDisabled())) {
  await cta.click();
  await page.waitForTimeout(500);
  const opt = page.locator(".quiz-option").first();
  if (await opt.count()) await opt.click();
  await page.locator(".modal .btn.btn--wide").click();
  await page.waitForTimeout(700);
  await page.locator(".result .row .btn").last().click();
}

// export
await page.locator(".app-header .icon-btn").click();
await page.waitForTimeout(400);
const dlPromise = page.waitForEvent("download", { timeout: 6000 }).catch(() => null);
await page.locator('.settings-row:has-text("Yedeği indir") button').click();
const dl = await dlPromise;
console.log("download", dl ? await dl.suggestedFilename() : "none");

// share card check
await page.locator(".screen-head .icon-btn").click();
await page.waitForTimeout(300);
await page.locator(".tab").nth(2).click();
await page.waitForTimeout(400);
const shareBtn = page.locator(".memory__actions button").first();
if (await shareBtn.count()) {
  await shareBtn.click();
  await page.waitForTimeout(1800);
  await page.screenshot({ path: `${OUT}/32-share.png` });
}

console.log("ERRORS", JSON.stringify(errors, null, 1));
await browser.close();
