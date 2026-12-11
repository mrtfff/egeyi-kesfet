import CDP from "chrome-remote-interface";
import fs from "node:fs";

const targets = await CDP.List({ port: 9222 });
console.log("targets", targets.map(t => [t.type, t.url]));
const target = targets.find(t => t.url.startsWith("https://localhost")) || targets.find(t => t.type === "page");
const client = await CDP({ target: target.webSocketDebuggerUrl, port: 9222 });
const { Page, Runtime } = client;
await Page.enable();
await Runtime.enable();
const errors = [];
Runtime.exceptionThrown(({ exceptionDetails }) => errors.push(exceptionDetails.text + " " + (exceptionDetails.exception?.description || "")));
Runtime.consoleAPICalled(({ type, args }) => {
  if (type === "error") errors.push(args.map(a => a.value ?? a.description ?? "").join(" "));
});

const sleep = (ms) => new Promise(r => setTimeout(r, ms));
const js = async (expression) => {
  const r = await Runtime.evaluate({ expression, awaitPromise: true, returnByValue: true });
  if (r.exceptionDetails) throw new Error(r.exceptionDetails.text);
  return r.result.value;
};
const shot = async (name) => {
  const { data } = await Page.captureScreenshot({ format: "png" });
  fs.writeFileSync(`/tmp/opencode/ege/shots/${name}.png`, Buffer.from(data, "base64"));
  console.log("shot", name);
};
const clickText = async (text) => js(`(()=>{const b=[...document.querySelectorAll('button')].find(x=>x.textContent.trim()===${JSON.stringify(text)}); if(!b) return 'notfound'; b.click(); return 'ok';})()`);

await sleep(800);
console.log("title", await js("document.querySelector('.onboard h1')?.textContent || 'none'"));
await shot("apk-10-onboard");
console.log("next1", await clickText("Devam"));
await sleep(400);
console.log("next2", await clickText("Devam"));
await sleep(400);
await shot("apk-11-mode");
console.log("start", await clickText("Başla"));
await sleep(8000);
await shot("apk-12-map");
console.log("markers", await js("document.querySelectorAll('.ege-marker').length"));
console.log("canvas", await js("document.querySelectorAll('canvas.maplibregl-canvas').length"));

console.log("markerclick", await js("(()=>{const m=document.querySelector('.ege-marker'); if(!m) return 'no'; m.click(); return 'ok';})()"));
await sleep(600);
await shot("apk-13-sheet");
console.log("discover", await js("(()=>{const b=document.querySelector('.poi-sheet .btn'); if(!b) return 'no'; b.click(); return 'ok';})()"));
await sleep(700);
await shot("apk-14-modal");
console.log("quiz", await js("(()=>{const q=document.querySelector('.quiz-option'); if(!q) return 'no'; q.click(); return 'ok';})()"));
await sleep(300);
console.log("complete", await js("(()=>{const b=document.querySelector('.modal .btn.btn--wide'); if(!b) return 'no'; b.click(); return 'ok';})()"));
await sleep(1000);
await shot("apk-15-result");
console.log("close", await js("(()=>{const b=[...document.querySelectorAll('.result .btn')].pop(); if(!b) return 'no'; b.click(); return 'ok';})()"));
await sleep(500);
console.log("tabcollection", await js("(()=>{const b=[...document.querySelectorAll('.tab')][1]; if(!b) return 'no'; b.click(); return 'ok';})()"));
await sleep(600);
await shot("apk-16-collection");
console.log("ERRORS", JSON.stringify(errors, null, 1));
await client.close();
