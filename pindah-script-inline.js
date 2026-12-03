const fs = require("fs");
const path = require("path");

const SKIP_FILES = /(-versi-awal|-backup)\.html$/;
const files = fs.readdirSync(".").filter(f => f.endsWith(".html") && !SKIP_FILES.test(f));

const shared = new Map();
const re = /<script((?![^>]*\bsrc=)[^>]*)>([\s\S]*?)<\/script>/gi;

for (const file of files) {
  const base = path.basename(file, ".html");
  let html = fs.readFileSync(file, "utf8");
  let n = 0, changed = false;

  html = html.replace(re, (whole, attrs, body) => {
    if (/type\s*=\s*["']application\/ld\+json["']/i.test(attrs)) return whole;
    if (/id\s*=\s*["']tailwind-config["']/i.test(attrs)) return whole;
    if (!body.trim()) return whole;

    const key = body.trim();
    let name = shared.get(key);
    if (!name) {
      if (/arunika_theme/.test(key)) name = "theme-init.js";
      else name = `js-${base}-${++n}.js`;
      shared.set(key, name);
      fs.writeFileSync(name, key + "\n", "utf8");
      console.log("  dibuat:", name);
    }
    changed = true;
    return `<script src="${name}"></script>`;
  });

  if (changed) {
    fs.writeFileSync(file, html, "utf8");
    console.log("diubah:", file);
  }
}
console.log("\nSelesai.");