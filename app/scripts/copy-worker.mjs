import fs from "node:fs";
import path from "node:path";
const src = "node_modules/maplibre-gl/dist/maplibre-gl-worker.mjs";
const dest = "public/maplibre-worker.js";
fs.mkdirSync(path.dirname(dest), { recursive: true });
fs.copyFileSync(src, dest);
console.log("copied", dest, fs.statSync(dest).size);
