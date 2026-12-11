import WebSocket from "ws";
const url = "ws://localhost:9222/devtools/page/C9893F9708D481790F8FF7EBABC11825";
const ws = new WebSocket(url);
ws.on("open", () => { console.log("open"); ws.send(JSON.stringify({id:1,method:"Runtime.evaluate",params:{expression:"1+1",returnByValue:true}})); });
ws.on("message", d => { console.log("msg", d.toString().slice(0,300)); process.exit(0); });
ws.on("error", e => { console.log("err", e.message); process.exit(1); });
ws.on("close", (c,r) => { console.log("close", c, r.toString()); process.exit(1); });
setTimeout(()=>{console.log("timeout");process.exit(2)},8000);
