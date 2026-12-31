import { readFileSync, existsSync } from "node:fs";
import { spawnSync } from "node:child_process";

const errors = [];
const warnings = [];

function check(condition, message) {
  if (!condition) errors.push(message);
}

for (const file of ["index.html", "style.css", "script.js", "capacitor.config.json"]) {
  check(existsSync(file), `Missing required file: ${file}`);
}

if (existsSync("index.html")) {
  const html = readFileSync("index.html", "utf8");
  const ids = [...html.matchAll(/\bid=["']([^"']+)["']/g)].map(match => match[1]);
  const duplicates = ids.filter((id, index) => ids.indexOf(id) !== index);
  check(duplicates.length === 0, `Duplicate HTML id(s): ${[...new Set(duplicates)].join(", ")}`);

  for (const id of ["new-career", "continue-career", "settings", "notice", "game-title"]) {
    check(ids.includes(id), `Required HTML element is missing: #${id}`);
  }

  for (const asset of ["style.css", "script.js"]) {
    check(existsSync(asset), `HTML dependency not found: ${asset}`);
  }
}

if (existsSync("script.js")) {
  const syntax = spawnSync(process.execPath, ["--check", "script.js"], { encoding: "utf8" });
  check(syntax.status === 0, `JavaScript syntax error:\n${syntax.stderr || syntax.stdout}`);
}

if (existsSync("style.css")) {
  const css = readFileSync("style.css", "utf8");
  const opens = (css.match(/{/g) || []).length;
  const closes = (css.match(/}/g) || []).length;
  check(opens === closes, `CSS brace count does not match (opening: ${opens}, closing: ${closes})`);
  if (!css.includes("@media (orientation: landscape)")) {
    warnings.push("No landscape-specific CSS rule was found.");
  }
}

console.log("\n=== SLOVENSKÝ FUTBALOVÝ MANAŽÉR — DIAGNOSTIKA ===\n");
for (const warning of warnings) console.log(`⚠ WARNING: ${warning}`);
for (const error of errors) console.error(`✖ ERROR: ${error}`);

if (errors.length) {
  console.error(`\nVýsledok: FAILED — ${errors.length} chyba(y), ${warnings.length} upozornenie(a).\n`);
  process.exit(1);
}

console.log(`✓ Základné kontroly prešli. ${warnings.length} upozornenie(a).\n`);
