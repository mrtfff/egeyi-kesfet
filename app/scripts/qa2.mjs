import { chromium } from "playwright-core";
import fs from "node:fs";

const CHROME = process.env.CHROME || "/home/mrtfff/.cache/ms-playwright/chromium-1248/chrome-linux64/chrome";
const URL = process.env.URL || "http://localhost:4174/";
const OUT = "/tmp/opencode/ege/shots";
fs.mkdirSync(OUT, { recursive: true });

const browser = await chromium.launch({ executablePath: CHROME, args: ["--no-sandbox", "--disable-dev-shm-usage"] });
const ctx = await browser.newContext({ viewport: { width: 430, height: 900 } });
const page = await ctx.newPage();
const errors = [];
page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
page.on("pageerror", (e) => errors.push(e.message));

await page.goto(URL, { waitUntil: "networkidle" });
await page.waitForTimeout(600);
// English onboarding
await page.getByRole("button", { name: /English/ }).click();
await page.getByRole("button", { name: /^Continue$/ }).click();
await page.waitForTimeout(250);
await page.getByRole("button", { name: /^Continue$/ }).click();
await page.waitForTimeout(250);
await page.screenshot({ path: `${OUT}/20-onboard-en-mode.png` });
await page.locator("#nick").fill("Test");
await page.getByRole("button", { name: /^Start$/ }).click();
await page.waitForSelector(".map-canvas");
await page.waitForTimeout(5000);
await page.screenshot({ path: `${OUT}/21-map-en.png` });

await page.locator(".ege-marker:visible").first().click();
await page.waitForTimeout(500);
await page.locator(".poi-sheet .btn").click();
await page.waitForTimeout(500);
await page.screenshot({ path: `${OUT}/22-modal-en.png` });
const opt = page.locator(".quiz-option").first();
if (await opt.count()) await opt.click();
await page.locator(".modal .btn.btn--wide").click();
await page.waitForTimeout(800);
const xpText = await page.locator(".xp-pill").innerText();
console.log("xp", xpText);
await page.locator(".result .row .btn").last().click();
await page.waitForTimeout(500);

// reload -> persistence
await page.reload({ waitUntil: "domcontentloaded" });
await page.waitForTimeout(4500);
const level = await page.locator(".level-pill").innerText();
console.log("after reload", level);
if (!level.includes("70")) errors.push(`persistence failed: ${level}`);
await page.screenshot({ path: `${OUT}/23-after-reload.png` });

// collection count
await page.getByRole("button", { name: /Collection/ }).click();
await page.waitForTimeout(400);
const progress = await page.locator(".progress-card__num").innerText();
console.log("collection", progress.replace(/\n/g, " "));

// settings + export download
await page.locator(".app-header .icon-btn").click();
await page.waitForTimeout(400);
const dl = page.waitForEvent("download", { timeout: 5000 }).catch(() => null);
await page.getByText("Download backup").click();
const download = await dl;
console.log("download", download ? await download.suggestedFilename() : "none");

// switch to Turkish
await page.getByRole("button", { name: "Türkçe" }).click();
await page.waitForTimeout(400);
const title = await page.locator(".screen-head h1").innerText();
console.log("settings title after TR", title);
await page.screenshot({ path: `${OUT}/24-settings-tr.png` });

// dark toggle
await page.getByRole("button", { name: "Koyu" }).click();
await page.waitForTimeout(300);
await page.screenshot({ path: `${OUT}/25-settings-dark.png` });

// desktop
const desktop = await browser.newPage({ viewport: { width: 1280, height: 900 } });
await desktop.goto(URL, { waitUntil: "networkidle" });
await desktop.waitForTimeout(400);
await desktop.screenshot({ path: `${OUT}/26-desktop-onboard.png` });

console.log("ERRORS", JSON.stringify(errors, null, 1));
await browser.close();
