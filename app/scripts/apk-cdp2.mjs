import WebSocket from "ws";
import fs from "node:fs";

const list = await (await fetch("http://localhost:9222/json/list")).json();
const target = list.find(t => t.url.startsWith("https://localhost")) || list[0];
const ws = new WebSocket(target.webSocketDebuggerUrl);
let id = 0;
const pending = new Map();
const listeners = new Map();
const errors = [];
ws.on("message", (raw) => {
  const msg = JSON.parse(raw.toString());
  if (msg.id && pending.has(msg.id)) {
    const { resolve, reject } = pending.get(msg.id);
    pending.delete(msg.id);
    msg.error ? reject(new Error(JSON.stringify(msg.error))) : resolve(msg.result);
  } else if (msg.method) {
    if (msg.method === "Runtime.exceptionThrown") errors.push(msg.params.exceptionDetails.text + " " + (msg.params.exceptionDetails.exception?.description || ""));
    if (msg.method === "Runtime.consoleAPICalled" && msg.params.type === "error") errors.push(msg.params.args.map(a => a.value ?? a.description ?? "").join(" "));
    (listeners.get(msg.method) || []).forEach(fn => fn(msg.params));
  }
});
await new Promise((res, rej) => { ws.on("open", res); ws.on("error", rej); });
const send = (method, params = {}) => new Promise((resolve, reject) => {
  const n = ++id;
  pending.set(n, { resolve, reject });
  ws.send(JSON.stringify({ id: n, method, params }));
});
await send("Page.enable");
await send("Runtime.enable");
const sleep = ms => new Promise(r => setTimeout(r, ms));
const js = async (expression) => {
  const r = await send("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true });
  if (r.exceptionDetails) throw new Error(r.exceptionDetails.text + " " + (r.exceptionDetails.exception?.description || ""));
  return r.result.value;
};
const shot = async (name) => {
  const { data } = await send("Page.captureScreenshot", { format: "png" });
  fs.writeFileSync(`/tmp/opencode/ege/shots/${name}.png`, Buffer.from(data, "base64"));
  console.log("shot", name);
};
const clickText = (text) => js(`(()=>{const b=[...document.querySelectorAll('button')].find(x=>x.textContent.trim()===${JSON.stringify(text)}); if(!b) return 'notfound'; b.click(); return 'ok';})()`);

await sleep(600);
console.log("title", await js("document.querySelector('.onboard h1')?.textContent || 'none'"));
await shot("apk-10-onboard");
console.log("next1", await clickText("Devam"));
await sleep(500);
console.log("next2", await clickText("Devam"));
await sleep(500);
await shot("apk-11-mode");
console.log("start", await clickText("Başla"));
await sleep(9000);
await shot("apk-12-map");
console.log("markers", await js("document.querySelectorAll('.ege-marker').length"));
console.log("canvas", await js("document.querySelectorAll('canvas.maplibregl-canvas').length"));
console.log("mapbg", await js("getComputedStyle(document.querySelector('.map-screen')).backgroundColor"));

console.log("markerclick", await js("(()=>{const m=document.querySelector('.ege-marker'); if(!m) return 'no'; m.click(); return 'ok';})()"));
await sleep(700);
await shot("apk-13-sheet");
console.log("discover", await js("(()=>{const b=document.querySelector('.poi-sheet .btn'); if(!b) return 'no'; b.click(); return 'ok';})()"));
await sleep(800);
await shot("apk-14-modal");
console.log("quiz", await js("(()=>{const q=document.querySelector('.quiz-option'); if(!q) return 'no'; q.click(); return 'ok';})()"));
await sleep(300);
console.log("complete", await js("(()=>{const b=document.querySelector('.modal .btn.btn--wide'); if(!b) return 'no'; b.click(); return 'ok';})()"));
await sleep(1000);
await shot("apk-15-result");
console.log("close", await js("(()=>{const b=[...document.querySelectorAll('.result .btn')].pop(); if(!b) return 'no'; b.click(); return 'ok';})()"));
await sleep(600);
console.log("collection", await js("(()=>{const b=[...document.querySelectorAll('.tab')][1]; if(!b) return 'no'; b.click(); return 'ok';})()"));
await sleep(700);
await shot("apk-16-collection");
console.log("ERRORS", JSON.stringify(errors, null, 1));
ws.close();
