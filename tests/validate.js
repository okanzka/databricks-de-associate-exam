// Validates the question bank: node tests/validate.js
const path = require("path");
global.window = {};
for (let n = 1; n <= 7; n++) require(path.join(__dirname, "..", "questions", `s${n}.js`));
require(path.join(__dirname, "..", "notes.js"));
const QB = window.QB;
const errs = [];
const ids = new Set();
const bi = (o, where) => { if (!o || typeof o.en !== "string" || typeof o.tr !== "string" || !o.en.trim() || !o.tr.trim()) errs.push(`${where}: missing en/tr`); };
const perSec = {}, ansDist = {};
for (const q of QB) {
  const w = q.id || "(no id)";
  if (!q.id || ids.has(q.id)) errs.push(`${w}: missing/duplicate id`);
  ids.add(q.id);
  if (!(q.section >= 1 && q.section <= 7)) errs.push(`${w}: bad section`);
  if (!String(q.id).startsWith(`s${q.section}-`)) errs.push(`${w}: id/section mismatch`);
  bi(q.q, `${w}.q`); bi(q.explanation, `${w}.explanation`);
  if (!Array.isArray(q.options) || q.options.length < 4 || q.options.length > 5) errs.push(`${w}: needs 4-5 options`);
  (q.options || []).forEach((o, i) => bi(o, `${w}.options[${i}]`));
  if (!Number.isInteger(q.answer) || q.answer < 0 || q.answer >= (q.options || []).length) errs.push(`${w}: bad answer index`);
  const en = (q.options || []).map(o => o.en.trim().toLowerCase());
  if (new Set(en).size !== en.length) errs.push(`${w}: duplicate options`);
  if (en.some(o => /all of the above|none of the above/.test(o))) errs.push(`${w}: positional option text`);
  if (q.source) { // optional; omitted = generated. past/official-sample need a YYYY-MM month
    if (!["generated", "past", "official-sample"].includes(q.source.type)) errs.push(`${w}: bad source.type`);
    if (q.source.type !== "generated" && !/^\d{4}-\d{2}$/.test(q.source.month || "")) errs.push(`${w}: source.month must be YYYY-MM`);
  }
  if (!/^https:\/\//.test(q.ref || "")) errs.push(`${w}: missing https ref`);
  perSec[q.section] = (perSec[q.section] || 0) + 1;
  ansDist[q.answer] = (ansDist[q.answer] || 0) + 1;
}
const quota = { 1: 3, 2: 9, 3: 10, 4: 7, 5: 5, 6: 4, 7: 7 };
for (const s in quota) if ((perSec[s] || 0) < quota[s]) errs.push(`section ${s}: only ${perSec[s] || 0} questions, exam needs ${quota[s]}`);
if (!window.NOTES || !window.NOTES.about || window.NOTES.about.sections.length < 4 || Object.keys(window.NOTES.sections).length !== 7 || window.NOTES.plan.length !== 10) errs.push("notes: need 7 sections and 10 plan days");
console.log(`questions: ${QB.length}`, "per section:", perSec, "answer index:", ansDist);
if (errs.length) { console.error(errs.join("\n")); process.exit(1); }
console.log("OK");
