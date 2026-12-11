import { chromium } from "playwright-core";
import fs from "node:fs";

const CHROME = process.env.CHROME || "/home/mrtfff/.cache/ms-playwright/chromium-1248/chrome-linux64/chrome";
const URL = process.env.URL || "http://localhost:4174/";
const OUT = "/tmp/opencode/ege/shots";
fs.mkdirSync(OUT, { recursive: true });

const browser = await chromium.launch({
  executablePath: CHROME,
  args: ["--no-sandbox", "--disable-dev-shm-usage"],
});
const page = await browser.newPage({ viewport: { width: 430, height: 900 }, deviceScaleFactor: 1 });
const errors = [];
page.on("console", (m) => {
  if (m.type() === "error") errors.push(`console: ${m.text()}`);
});
page.on("pageerror", (e) => errors.push(`pageerror: ${e.message}`));

const shot = async (name) => {
  await page.waitForTimeout(350);
  await page.screenshot({ path: `${OUT}/${name}.png` });
  console.log("shot", name);
};

await page.goto(URL, { waitUntil: "networkidle" });
await page.waitForTimeout(800);
await shot("01-onboarding");

// language step -> next
await page.getByRole("button", { name: /Devam/ }).click();
await page.waitForTimeout(250);
await shot("02-intro");
await page.getByRole("button", { name: /Devam/ }).click();
await page.waitForTimeout(250);
await shot("03-mode");
await page.locator("#nick").fill("Test");
await page.getByRole("button", { name: /^Başla$/ }).click();

await page.waitForSelector(".map-canvas", { timeout: 15000 });
await page.waitForTimeout(4500);
await shot("04-map");

const markers = await page.locator(".ege-marker").count();
console.log("markers", markers);

// select the first marker
await page.locator(".ege-marker:visible").first().click();
await page.waitForTimeout(600);
await shot("05-sheet");

// discover
await page.locator(".poi-sheet .btn").click();
await page.waitForTimeout(600);
await shot("06-modal");

const quiz = page.locator(".quiz-option").first();
if (await quiz.count()) {
  await quiz.click();
  await page.waitForTimeout(250);
}
await page.locator(".modal .btn.btn--wide").click();
await page.waitForTimeout(900);
await shot("07-result");

await page.locator(".result .row .btn").last().click();
await page.waitForTimeout(400);

// tabs
await page.getByRole("button", { name: /Koleksiyon/ }).click();
await page.waitForTimeout(500);
await shot("08-collection");

await page.getByRole("button", { name: /Anılar/ }).click();
await page.waitForTimeout(500);
await shot("09-memories");

// share from memory
const shareBtn = page.locator(".memory__actions button").first();
if (await shareBtn.count()) {
  await shareBtn.click();
  await page.waitForTimeout(1800);
  await shot("10-share");
  await page.locator(".modal__close").click();
  await page.waitForTimeout(300);
}

await page.getByRole("button", { name: /Profil/ }).click();
await page.waitForTimeout(500);
await shot("11-profile");

// QR
await page.locator(".id-card__qr").click();
await page.waitForTimeout(700);
await shot("12-qr");
await page.locator(".modal__close").click();
await page.waitForTimeout(250);

// settings
await page.locator(".app-header .icon-btn").click();
await page.waitForTimeout(500);
await shot("13-settings");

// dark theme
await page.getByRole("button", { name: /^Koyu$/ }).click();
await page.waitForTimeout(500);
await shot("14-settings-dark");
await page.locator(".screen-head .icon-btn").click();
await page.waitForTimeout(400);
await page.locator(".tab").first().click();
await page.waitForTimeout(1200);
await shot("15-map-dark");

console.log("ERRORS", JSON.stringify(errors, null, 1));
await browser.close();
