import WebSocket from "ws";
const list = await (await fetch("http://localhost:9222/json/list")).json();
const target = list.find((t) => t.url.startsWith("https://localhost")) || list[0];
const ws = new WebSocket(target.webSocketDebuggerUrl);
let id = 0;
const pending = new Map();
ws.on("message", (raw) => {
  const m = JSON.parse(raw);
  if (m.id && pending.has(m.id)) {
    const p = pending.get(m.id);
    pending.delete(m.id);
    m.error ? p.reject(m.error) : p.resolve(m.result);
  }
});
await new Promise((res, rej) => { ws.on("open", res); ws.on("error", rej); });
const send = (method, params = {}) =>
  new Promise((resolve, reject) => {
    const n = ++id;
    pending.set(n, { resolve, reject });
    ws.send(JSON.stringify({ id: n, method, params }));
  });
const js = async (e) => {
  const r = await send("Runtime.evaluate", { expression: e, returnByValue: true, awaitPromise: true });
  if (r.exceptionDetails) console.log("EX", r.exceptionDetails.text);
  return r.result.value;
};
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const clickText = (t) =>
  js(`(()=>{const b=[...document.querySelectorAll('button')].find(x=>x.textContent.trim()===${JSON.stringify(t)}); if(!b) return 'notfound'; b.click(); return 'ok';})()`);

console.log("title", await js("document.title"));
console.log("next", await clickText("Devam"));
await sleep(500);
console.log("next2", await clickText("Devam"));
await sleep(500);
console.log("nick input", await js("!!document.querySelector('#nick')"));
await js(`(()=>{const el=document.querySelector('#nick'); const set=Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype,'value').set; set.call(el,'EgeTest'); el.dispatchEvent(new Event('input',{bubbles:true})); return el.value;})()`);
await sleep(500);
console.log("start", await clickText("Başla"));
await sleep(10000);
console.log("markers", await js("document.querySelectorAll('.ege-marker').length"));
console.log("emptypanel", await js("document.querySelectorAll('.poi-sheet--empty').length"));
console.log("questbar", await js("document.querySelector('.quest-bar__count')?.textContent || 'none'"));
console.log("questchips", await js("[...document.querySelectorAll('.quest-dot')].map(x=>x.textContent.trim())"));
console.log("tabs", await js("[...document.querySelectorAll('.tab')].map(x=>x.textContent.trim())"));
await js("[...document.querySelectorAll('.tab')][3].click()");
await sleep(800);
console.log("profile friends title", await js("[...document.querySelectorAll('.section-title h2')].map(x=>x.textContent.trim())"));
console.log("add friend btn", await js("[...document.querySelectorAll('button')].some(b=>b.textContent.includes('Arkadaş ekle'))"));
await js("[...document.querySelectorAll('.tab')][2].click()");
await sleep(800);
console.log("memories buttons", await js("[...document.querySelectorAll('button')].map(b=>b.textContent.trim()).filter(t=>t.includes('Anı'))"));
console.log("own code", await js("document.querySelector('.id-card__value')?.textContent || 'none'"));
ws.close();
