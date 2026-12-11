import { chromium } from "playwright-core";
import fs from "node:fs";

const CHROME = process.env.CHROME || "/home/mrtfff/.cache/ms-playwright/chromium-1248/chrome-linux64/chrome";
const URL = process.env.URL || "http://localhost:4174/";
const OUT = "/tmp/opencode/ege/shots";
fs.mkdirSync(OUT, { recursive: true });

const browser = await chromium.launch({ executablePath: CHROME, args: ["--no-sandbox", "--disable-dev-shm-usage"] });
const ctx = await browser.newContext({ viewport: { width: 430, height: 900 }, acceptDownloads: true });
const page = await ctx.newPage();
const errors = [];
page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
page.on("pageerror", (e) => errors.push(e.message));
page.on("dialog", (d) => d.accept());

await page.goto(URL, { waitUntil: "domcontentloaded" });
await page.waitForTimeout(700);
await page.getByRole("button", { name: /^Devam$/ }).click();
await page.getByRole("button", { name: /^Devam$/ }).click();
await page.locator("#nick").fill("Test");
await page.getByRole("button", { name: /^Başla$/ }).click();
await page.waitForSelector(".map-canvas");
await page.waitForTimeout(4000);

// discover
await page.locator(".ege-marker:visible").first().click();
await page.waitForTimeout(400);
await page.locator(".poi-sheet .btn").click();
await page.waitForTimeout(400);
const opt = page.locator(".quiz-option").first();
if (await opt.count()) await opt.click();
await page.locator(".modal .btn.btn--wide").click();
await page.waitForTimeout(700);
await page.locator(".result .row .btn").last().click();

// export
await page.locator(".app-header .icon-btn").click();
await page.waitForTimeout(400);
const dlPromise = page.waitForEvent("download");
await page.locator('.settings-row:has-text("Yedeği indir") button').click();
const dl = await dlPromise;
const backup = "/tmp/opencode/ege/backup.json";
await dl.saveAs(backup);
console.log("backup", fs.statSync(backup).size);

// reset
await page.locator('.settings-row:has-text("Her şeyi sıfırla") button').click();
await page.waitForTimeout(800);
console.log("onboarding after reset", await page.getByText("Dilini seç").count());
await page.screenshot({ path: `${OUT}/40-after-reset.png` });

// onboard again
await page.getByRole("button", { name: /^Devam$/ }).click();
await page.getByRole("button", { name: /^Devam$/ }).click();
await page.locator("#nick").fill("Test");
await page.getByRole("button", { name: /^Başla$/ }).click();
await page.waitForTimeout(3500);

console.log("onboard count", await page.locator(".onboard").count(), "header count", await page.locator(".app-header .icon-btn").count());
await page.screenshot({ path: `${OUT}/41-before-import.png` });
// import
await page.locator(".app-header .icon-btn").click();
await page.waitForTimeout(400);
await page.setInputFiles('input[type="file"]', backup);
await page.waitForTimeout(900);
console.log("imported xp", await page.locator(".level-pill").innerText());

console.log("ERRORS", JSON.stringify(errors, null, 1));
await browser.close();
