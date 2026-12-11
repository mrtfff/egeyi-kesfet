import { chromium } from "playwright-core";
const browser = await chromium.launch({
  executablePath: "/home/mrtfff/.cache/ms-playwright/chromium-1248/chrome-linux64/chrome",
  args: ["--no-sandbox"],
});
async function onboard(name) {
  const ctx = await browser.newContext({ viewport: { width: 430, height: 900 } });
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto("http://localhost:4174/", { waitUntil: "domcontentloaded" });
  await page.waitForTimeout(600);
  await page.getByRole("button", { name: /^Devam$/ }).click();
  await page.getByRole("button", { name: /^Devam$/ }).click();
  await page.locator("#nick").fill(name);
  await page.getByRole("button", { name: /^Başla$/ }).click();
  await page.waitForTimeout(4200);
  await page.locator(".tab").nth(3).click();
  await page.waitForTimeout(300);
  const id = (await page.locator(".id-card__value").innerText()).trim();
  return { page, errors, id };
}
async function addFriend(page, code, name) {
  await page.locator(".section-title", { hasText: "Arkadaşlar" }).locator("button").click();
  await page.waitForTimeout(400);
  await page.locator("#friend-code").fill(code);
  await page.locator("#friend-name").fill(name);
  await page.getByRole("button", { name: /^Ekle$/ }).click();
  await page.waitForTimeout(700);
}
async function writeMemory(page, text) {
  await page.locator(".tab").nth(2).click();
  await page.waitForTimeout(400);
  await page.getByRole("button", { name: /Anı ekle/ }).click();
  await page.waitForTimeout(300);
  await page.locator("#free-note").fill(text);
  await page.locator(".modal .btn--wide").click();
  await page.waitForTimeout(600);
}
async function redeem(page, code) {
  await page.getByRole("button", { name: /Anı kodu kullan/ }).click();
  await page.waitForTimeout(300);
  await page.locator(".modal .gift-code").fill(code);
  await page.locator(".modal .btn--wide").click();
  await page.waitForTimeout(700);
  const rows = await page.locator(".memory").count();
  const err = await page.locator(".modal p").filter({ hasText: "Geçersiz" }).count();
  return { rows, err };
}

const A = await onboard("Ada");
const B = await onboard("Bora");
const C = await onboard("Cem");
await addFriend(A.page, B.id, "Bora");
await addFriend(A.page, C.id, "Cem");
await addFriend(B.page, A.id, "Ada");
console.log("A/C friend rows:", await A.page.locator(".friend-row").count(), await C.page.locator(".friend-row").count());

await writeMemory(A.page, "Sadece Bora'ya: Botanik'te çay.");
await A.page.locator('.memory button[aria-label="Anı paylaş"]').first().click();
await A.page.waitForTimeout(300);
console.log("target chips:", await A.page.locator(".memory-share-targets .chip").allInnerTexts());
await A.page.locator(".memory-share-targets .chip", { hasText: "Bora" }).click();
await A.page.waitForTimeout(200);
console.log("target hint:", await A.page.locator(".memory-share-targets__hint").innerText());
await A.page.getByRole("button", { name: /Kod oluştur/ }).click();
await A.page.waitForTimeout(900);
const directed = await A.page.locator(".gift-code").inputValue();
console.log("directed code length:", directed.length, "qr:", await A.page.locator(".modal .qr-wrap img").count());
await A.page.locator(".modal__close").click();

// C hedef değil: alamamalı
await C.page.locator(".tab").nth(2).click();
await C.page.waitForTimeout(400);
let r = await redeem(C.page, directed);
console.log("C (not target) rows/err:", r.rows, r.err);
await C.page.locator(".modal__close").click();

// B hedef: almalı, ikinci kez alamamalı
await B.page.locator(".tab").nth(2).click();
await B.page.waitForTimeout(400);
r = await redeem(B.page, directed);
console.log("B (target) rows/err:", r.rows, r.err);
console.log("B memory text:", await B.page.locator(".memory").first().innerText());
r = await redeem(B.page, directed);
console.log("B second try rows/err:", r.rows, r.err);
await B.page.locator(".modal__close").click();

// Açık paylaşım hâlâ çalışıyor: C alabilmeli
await A.page.locator('.memory button[aria-label="Anı paylaş"]').first().click();
await A.page.waitForTimeout(300);
await A.page.locator(".memory-share-targets .chip", { hasText: "Herkes" }).click();
await A.page.getByRole("button", { name: /Kod oluştur/ }).click();
await A.page.waitForTimeout(800);
const openCode = await A.page.locator(".gift-code").inputValue();
await A.page.locator(".modal__close").click();
r = await redeem(C.page, openCode);
console.log("C (open share) rows/err:", r.rows, r.err);
console.log("ERRORS", JSON.stringify(A.errors), JSON.stringify(B.errors), JSON.stringify(C.errors));
await browser.close();
