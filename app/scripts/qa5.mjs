import { chromium } from "playwright-core";
import fs from "node:fs";
const CHROME = process.env.CHROME || "/home/mrtfff/.cache/ms-playwright/chromium-1248/chrome-linux64/chrome";
const URL = process.env.URL || "http://localhost:4174/";
const browser = await chromium.launch({ executablePath: CHROME, args: ["--no-sandbox"] });
const ctx = await browser.newContext({ viewport: { width: 430, height: 900 }, acceptDownloads: true });
const page = await ctx.newPage();
const errors = [];
page.on("console", m => m.type() === "error" && errors.push(m.text()));
page.on("pageerror", e => errors.push(e.message));
page.on("dialog", d => d.accept());
const sleep = ms => new Promise(r => setTimeout(r, ms));

await page.goto(URL, { waitUntil: "domcontentloaded" });
await sleep(700);
await page.getByRole("button", { name: /^Devam$/ }).click();
await page.getByRole("button", { name: /^Devam$/ }).click();
await page.locator("#nick").fill("Test");
await page.getByRole("button", { name: /^Başla$/ }).click();
await page.waitForSelector(".map-canvas");
await sleep(3000);
await page.locator(".ege-marker:visible").first().click();
await sleep(400);
await page.locator(".poi-sheet .btn").click();
await sleep(400);
const opt = page.locator(".quiz-option").first();
if (await opt.count()) await opt.click();
await page.locator(".modal .btn.btn--wide").click();
await sleep(700);
await page.locator(".result .row .btn").last().click();
await sleep(400);

// export
await page.locator(".app-header .icon-btn").click();
await sleep(400);
const dlPromise = page.waitForEvent("download");
await page.locator('.settings-row:has-text("Yedeği indir") button').click();
const dl = await dlPromise;
const backup = "/tmp/opencode/ege/qa5-backup.json";
await dl.saveAs(backup);
const raw = JSON.parse(fs.readFileSync(backup, "utf8"));
raw.state.xp = 500;
raw.state.nickname = "Test Kullanıcı";
fs.writeFileSync("/tmp/opencode/ege/qa5-backup2.json", JSON.stringify(raw));

// import
await page.setInputFiles('input[type="file"]', "/tmp/opencode/ege/qa5-backup2.json");
await sleep(900);
await page.locator(".screen-head .icon-btn").click();
await sleep(600);
const level = await page.locator(".level-pill").innerText();
console.log("imported level:", level);
if (!level.includes("500")) throw new Error("import XP failed");

// reset
await page.locator(".app-header .icon-btn").click();
await sleep(400);
await page.locator('.settings-row:has-text("Her şeyi sıfırla") button').click();
await sleep(1200);
const onboard = await page.locator(".onboard").count();
console.log("reset onboarding:", onboard);
if (onboard !== 1) throw new Error("reset failed");
console.log("ERRORS", JSON.stringify(errors));
await browser.close();
