import fs from "node:fs";
const data = JSON.parse(fs.readFileSync("src/data/content.json", "utf8"));
const valid = new Set(["faculty","library","food","green","art","sport","health","admin","myo","institute","dorm","gate"]);
const ids = new Set();
const errors = [];
for (const p of data.pois) {
  if (ids.has(p.id)) errors.push(`duplicate id ${p.id}`);
  ids.add(p.id);
  if (!valid.has(p.category)) errors.push(`${p.id}: category ${p.category}`);
  if (!Number.isFinite(p.lat) || !Number.isFinite(p.lng)) errors.push(`${p.id}: coords`);
  for (const k of ["name","story","fact"]) {
    if (!p[k]?.tr || !p[k]?.en) errors.push(`${p.id}: ${k} missing lang`);
  }
  if (p.story.tr.length > 220 || p.story.en.length > 240) errors.push(`${p.id}: story too long`);
  if (p.fact.tr.length > 180 || p.fact.en.length > 200) errors.push(`${p.id}: fact too long`);
  if (!Array.isArray(p.sources) || p.sources.length < 1) errors.push(`${p.id}: sources`);
  if (p.quiz) {
    if (!p.quiz.options || p.quiz.options.length !== 4) errors.push(`${p.id}: quiz options`);
    if (!(p.quiz.answer >= 0 && p.quiz.answer < 4)) errors.push(`${p.id}: quiz answer`);
    if (!p.quiz.explain?.tr || !p.quiz.explain?.en) errors.push(`${p.id}: quiz explain`);
  }
}
const counts = {};
for (const p of data.pois) counts[p.category] = (counts[p.category] || 0) + 1;
console.log("POIs:", data.pois.length, "quizzes:", data.pois.filter(p=>p.quiz).length);
console.log("categories:", counts);
console.log("errors:", errors.length ? errors : "none");
if (errors.length) process.exit(1);
