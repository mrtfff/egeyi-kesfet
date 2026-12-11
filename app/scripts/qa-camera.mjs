import { chromium } from "playwright-core";
const browser = await chromium.launch({
  executablePath: "/home/mrtfff/.cache/ms-playwright/chromium-1248/chrome-linux64/chrome",
  args: ["--no-sandbox"],
});
const ctx = await browser.newContext({ viewport: { width: 430, height: 900 } });
// Camera explicitly denied, no fake device.
await ctx.grantPermissions([]);
const page = await ctx.newPage();
const errors = [];
page.on("pageerror", (e) => errors.push(e.message));
await page.goto("http://localhost:4174/", { waitUntil: "domcontentloaded" });
await page.waitForTimeout(600);
await page.getByRole("button", { name: /^Devam$/ }).click();
await page.getByRole("button", { name: /^Devam$/ }).click();
await page.locator("#nick").fill("Cem");
await page.getByRole("button", { name: /^Başla$/ }).click();
await page.waitForTimeout(4200);
await page.locator(".tab").nth(3).click();
await page.waitForTimeout(400);
const ownId = await page.locator(".id-card__value").innerText();
await page.getByRole("button", { name: /Arkadaş ekle/ }).first().click();
await page.waitForTimeout(300);
await page.getByRole("button", { name: /QR ile tara/ }).click();
await page.waitForTimeout(2500);
const err = await page.locator(".qr-scanner__error").innerText().catch(() => "none");
console.log("camera error shown:", JSON.stringify(err));
// fall back to code tab and add a friend manually
await page.getByRole("button", { name: /Kodla ekle/ }).click();
await page.waitForTimeout(300);
await page.locator("#friend-code").fill("EGE-TEST-0001");
await page.locator("#friend-name").fill("Deniz");
await page.getByRole("button", { name: /^Ekle$/ }).click();
await page.waitForTimeout(700);
console.log("friend rows after fallback:", await page.locator(".friend-row").count());
console.log("own code still visible:", Boolean(ownId));
console.log("ERRORS", JSON.stringify(errors));
await browser.close();
