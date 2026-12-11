import { chromium } from "playwright-core";
const browser = await chromium.launch({
  executablePath: "/home/mrtfff/.cache/ms-playwright/chromium-1248/chrome-linux64/chrome",
  args: ["--no-sandbox"],
});
async function onboard(name) {
  const ctx = await browser.newContext({ viewport: { width: 430, height: 900 } });
  const page = await ctx.newPage();
  page.on("pageerror", (e) => console.log("PAGEERR", e.message));
  await page.goto("http://localhost:4174/", { waitUntil: "domcontentloaded" });
  await page.waitForTimeout(600);
  await page.getByRole("button", { name: /^Devam$/ }).click();
  await page.getByRole("button", { name: /^Devam$/ }).click();
  await page.locator("#nick").fill(name);
  await page.getByRole("button", { name: /^Başla$/ }).click();
  await page.waitForTimeout(4200);
  await page.locator(".tab").nth(2).click();
  await page.waitForTimeout(400);
  return page;
}
const A = await onboard("Ada");
const B = await onboard("Bora");

// A writes a memory
await A.getByRole("button", { name: /Anı ekle/ }).click();
await A.waitForTimeout(300);
await A.locator("#free-note").fill("Kampüste ilk bahar, Botanik'te çay.");
await A.locator(".modal .btn--wide").click();
await A.waitForTimeout(600);
console.log("A memories", await A.locator(".memory").count());

// A shares it
await A.locator('.memory button[aria-label="Anı paylaş"]').first().click();
await A.waitForTimeout(300);
await A.getByRole("button", { name: /Kod oluştur/ }).click();
await A.waitForTimeout(1000);
const code = await A.locator(".gift-code").inputValue();
console.log("memory code length", code.length);
console.log("memory qr", await A.locator(".modal .qr-wrap img").count());
await A.locator(".modal__close").click();
await A.waitForTimeout(300);

// B redeems
await B.getByRole("button", { name: /Anı kodu kullan/ }).click();
await B.waitForTimeout(300);
await B.locator(".modal .gift-code").fill(code);
await B.locator(".modal .btn--wide").click();
await B.waitForTimeout(800);
const rows = await B.locator(".memory").allInnerTexts();
console.log("B memories", rows.length, JSON.stringify(rows));
console.log("B toast", await B.locator(".toast").innerText().catch(() => "none"));
await B.screenshot({ path: "/tmp/opencode/ege/shots/memory-shared.png" });

// redeeming twice must fail
await B.getByRole("button", { name: /Anı kodu kullan/ }).click();
await B.waitForTimeout(300);
await B.locator(".modal .gift-code").fill(code);
await B.locator(".modal .btn--wide").click();
await B.waitForTimeout(500);
console.log("B duplicate memories", await B.locator(".memory").count());
console.log("B error visible", await B.locator(".modal .small[style]").count());
await browser.close();
