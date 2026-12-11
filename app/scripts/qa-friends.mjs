import { chromium } from "playwright-core";
const browser = await chromium.launch({
  executablePath: "/home/mrtfff/.cache/ms-playwright/chromium-1248/chrome-linux64/chrome",
  args: ["--no-sandbox", "--use-fake-device-for-media-stream", "--use-fake-ui-for-media-stream"],
});
async function onboard(name) {
  const ctx = await browser.newContext({ viewport: { width: 430, height: 900 }, permissions: ["camera"] });
  const page = await ctx.newPage();
  page.on("pageerror", (e) => console.log("PAGEERR", e.message));
  await page.goto("http://localhost:4174/", { waitUntil: "domcontentloaded" });
  await page.waitForTimeout(700);
  await page.getByRole("button", { name: /^Devam$/ }).click();
  await page.getByRole("button", { name: /^Devam$/ }).click();
  await page.locator("#nick").fill(name);
  await page.getByRole("button", { name: /^Başla$/ }).click();
  await page.waitForTimeout(4500);
  await page.locator(".tab").nth(3).click();
  await page.waitForTimeout(500);
  const id = await page.locator(".id-card__value").innerText();
  return { ctx, page, id };
}
const A = await onboard("Ada");
const B = await onboard("Bora");
console.log("ids", A.id, B.id);

async function addFriend(page, code, name) {
  await page.locator(".section-title", { hasText: "Arkadaşlar" }).locator("button").click();
  await page.waitForTimeout(400);
  await page.locator("#friend-code").fill(code);
  await page.locator("#friend-name").fill(name);
  await page.getByRole("button", { name: /^Ekle$/ }).click();
  await page.waitForTimeout(700);
}
await addFriend(B.page, A.id, "Ada");
console.log("B friends", await B.page.locator(".friend-row").count());
await addFriend(A.page, B.id, "Bora");
console.log("A friends", await A.page.locator(".friend-row").count());

// leaderboard
console.log("B leaderboard", await B.page.locator(".leader-row").allInnerTexts());

// B sends gift to Ada
await B.page.locator('.friend-row button[aria-label="Hediye gönder"]').first().click();
await B.page.waitForTimeout(400);
await B.page.locator(".gift-item").nth(1).click();
await B.page.locator(".modal .btn--wide").click();
await B.page.waitForTimeout(1400);
const giftCode = await B.page.locator(".gift-code").inputValue();
console.log("gift code length", giftCode.length);
console.log("gift qr", await B.page.locator(".modal .qr-wrap img").count());
await B.page.locator(".modal__close").click();
await B.page.waitForTimeout(300);

// A redeems
await A.page.getByRole("button", { name: /Hediyeyi al/ }).click();
await A.page.waitForTimeout(400);
await A.page.locator(".modal .gift-code").fill(giftCode);
await A.page.locator(".modal .btn--wide").click();
await A.page.waitForTimeout(900);
console.log("A gifts", await A.page.locator(".card").filter({ hasText: "Gelen hediyeler" }).count());
console.log("A toast", await A.page.locator(".toast").innerText().catch(() => "none"));
await A.page.waitForTimeout(800);
console.log("A rows", await A.page.locator(".friend-row").allInnerTexts());
await A.page.screenshot({ path: "/tmp/opencode/ege/shots/friends-profile.png" });

// camera permission / QR scanner
await A.page.getByRole("button", { name: /Arkadaş ekle/ }).first().click();
await A.page.waitForTimeout(400);
await A.page.getByRole("button", { name: /QR ile tara/ }).click();
await A.page.waitForTimeout(2500);
console.log("qr video", await A.page.locator(".qr-video").count());
console.log("qr error", await A.page.locator(".qr-scanner__error").count());
await A.page.screenshot({ path: "/tmp/opencode/ege/shots/friends-qr.png" });
console.log("A friends final", await A.page.locator(".friend-row").count());
await browser.close();
