import { chromium } from "playwright-core";
const browser = await chromium.launch({
  executablePath: "/home/mrtfff/.cache/ms-playwright/chromium-1248/chrome-linux64/chrome",
  args: ["--no-sandbox"],
});

async function onboard(name, tab) {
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
  await page.locator(".tab").nth(tab).click();
  await page.waitForTimeout(400);
  return { page, errors };
}

async function friendCode(page) {
  await page.locator(".tab").nth(3).click();
  await page.waitForTimeout(300);
  return (await page.locator(".id-card__value").innerText()).trim();
}

async function addFriend(page, code, name) {
  await page.locator(".section-title", { hasText: "Arkadaşlar" }).locator("button").click();
  await page.waitForTimeout(400);
  await page.locator("#friend-code").fill(code);
  await page.locator("#friend-name").fill(name);
  await page.getByRole("button", { name: /^Ekle$/ }).click();
  await page.waitForTimeout(700);
}

// 3 ayrı karakter, 3 ayrı izole oturum
const A = await onboard("Ada", 3);
const B = await onboard("Bora", 3);
const C = await onboard("Cem", 3);
const [idA, idB, idC] = await Promise.all([friendCode(A.page), friendCode(B.page), friendCode(C.page)]);
console.log("ids", idA, idB, idC);
console.log("unique ids", new Set([idA, idB, idC]).size === 3);

// A<->B arkadaş, C -> A arkadaş
await addFriend(B.page, idA, "Ada");
await addFriend(A.page, idB, "Bora");
await addFriend(C.page, idA, "Ada");
console.log("friend counts A/B/C:", await A.page.locator(".friend-row").count(),
  await B.page.locator(".friend-row").count(), await C.page.locator(".friend-row").count());

// B, A'ya yönlendirilmiş hediye üretir
await B.page.locator('.friend-row button[aria-label="Hediye gönder"]').first().click();
await B.page.waitForTimeout(400);
await B.page.locator(".gift-item").nth(2).click();
await B.page.locator(".modal .btn--wide").click();
await B.page.waitForTimeout(1200);
const giftCode = await B.page.locator(".gift-code").inputValue();
await B.page.locator(".modal__close").click();
await B.page.waitForTimeout(300);
console.log("gift code", giftCode.length);

// C (arkadaş ama hedef değil) hediye kodunu alamamalı
await C.page.getByRole("button", { name: /Hediyeyi al/ }).click();
await C.page.waitForTimeout(300);
await C.page.locator(".modal .gift-code").fill(giftCode);
await C.page.locator(".modal .btn--wide").click();
await C.page.waitForTimeout(600);
console.log("C gifts after wrong redeem:", await C.page.locator(".friend-row").filter({ hasText: "Yıldız" }).count());
console.log("C modal error:", await C.page.locator(".modal p").filter({ hasText: "Geçersiz" }).count());
await C.page.locator(".modal__close").click();

// A almalı
await A.page.getByRole("button", { name: /Hediyeyi al/ }).click();
await A.page.waitForTimeout(300);
await A.page.locator(".modal .gift-code").fill(giftCode);
await A.page.locator(".modal .btn--wide").click();
await A.page.waitForTimeout(800);
console.log("A gifts after redeem:", await A.page.locator(".friend-row").filter({ hasText: "Yıldız" }).count());

// Aynı hediye aynı cihazda ikinci kez alınamaz
await A.page.getByRole("button", { name: /Hediyeyi al/ }).click();
await A.page.waitForTimeout(300);
await A.page.locator(".modal .gift-code").fill(giftCode);
await A.page.locator(".modal .btn--wide").click();
await A.page.waitForTimeout(600);
console.log("A duplicate gift rows:", await A.page.locator(".friend-row").filter({ hasText: "Yıldız" }).count());
console.log("A duplicate gift error:", await A.page.locator(".modal p").filter({ hasText: "Geçersiz" }).count());
await A.page.locator(".modal__close").click();

// Gönderen kendi hediyesini alamaz
await B.page.getByRole("button", { name: /Hediyeyi al/ }).click();
await B.page.waitForTimeout(300);
await B.page.locator(".modal .gift-code").fill(giftCode);
await B.page.locator(".modal .btn--wide").click();
await B.page.waitForTimeout(600);
console.log("B own gift rows:", await B.page.locator(".friend-row").filter({ hasText: "Yıldız" }).count());
await B.page.locator(".modal__close").click();

// A anı yazar ve paylaşır; C alır, B aynı kodla ikinci kez alamaz
await A.page.locator(".tab").nth(2).click();
await A.page.waitForTimeout(400);
await A.page.getByRole("button", { name: /Anı ekle/ }).click();
await A.page.waitForTimeout(300);
await A.page.locator("#free-note").fill("Üç kişilik test anısı: Kantinde buluştuk.");
await A.page.locator(".modal .btn--wide").click();
await A.page.waitForTimeout(600);
await A.page.locator('.memory button[aria-label="Anı paylaş"]').first().click();
await A.page.waitForTimeout(300);
await A.page.getByRole("button", { name: /Kod oluştur/ }).click();
await A.page.waitForTimeout(900);
const memCode = await A.page.locator(".gift-code").inputValue();
await A.page.locator(".modal__close").click();

await C.page.locator(".tab").nth(2).click();
await C.page.waitForTimeout(400);
await C.page.getByRole("button", { name: /Anı kodu kullan/ }).click();
await C.page.waitForTimeout(300);
await C.page.locator(".modal .gift-code").fill(memCode);
await C.page.locator(".modal .btn--wide").click();
await C.page.waitForTimeout(700);
console.log("C shared memory:", await C.page.locator(".memory").count(), JSON.stringify(await C.page.locator(".memory").allInnerTexts()));

// Aynı cihazda ikinci kez alınamaz
await C.page.getByRole("button", { name: /Anı kodu kullan/ }).click();
await C.page.waitForTimeout(300);
await C.page.locator(".modal .gift-code").fill(memCode);
await C.page.locator(".modal .btn--wide").click();
await C.page.waitForTimeout(700);
console.log("C duplicate memory rows:", await C.page.locator(".memory").count());
console.log("C duplicate error:", await C.page.locator(".modal p").filter({ hasText: "Geçersiz" }).count());
await C.page.locator(".modal__close").click();

// Açık paylaşım kodu: her arkadaş kendi cihazında bir kez alabilir
await B.page.locator(".tab").nth(2).click();
await B.page.waitForTimeout(400);
await B.page.getByRole("button", { name: /Anı kodu kullan/ }).click();
await B.page.waitForTimeout(300);
await B.page.locator(".modal .gift-code").fill(memCode);
await B.page.locator(".modal .btn--wide").click();
await B.page.waitForTimeout(700);
console.log("B open share rows:", await B.page.locator(".memory").count());

// Liderlik tabloları kişinin kendi arkadaş çevresiyle sınırlı mı
console.log("A leaderboard:", await A.page.locator(".tab").nth(3).click().then(async () => {
  await A.page.waitForTimeout(400);
  return A.page.locator(".leader-row__name").allInnerTexts();
}));
console.log("B leaderboard:", await B.page.locator(".tab").nth(3).click().then(async () => {
  await B.page.waitForTimeout(400);
  return B.page.locator(".leader-row__name").allInnerTexts();
}));
console.log("C leaderboard:", await C.page.locator(".tab").nth(3).click().then(async () => {
  await C.page.waitForTimeout(400);
  return C.page.locator(".leader-row__name").allInnerTexts();
}));

console.log("A ERRORS", JSON.stringify(A.errors), "B ERRORS", JSON.stringify(B.errors), "C ERRORS", JSON.stringify(C.errors));
await browser.close();
