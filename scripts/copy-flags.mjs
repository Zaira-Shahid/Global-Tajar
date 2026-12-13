// Self-hosts the country flags for the phone field (instead of the library's default third-party URL).
// Runs before dev/build; output (public/flags) is git-ignored.
import fs from "node:fs";
import path from "node:path";

const src = path.join("node_modules", "country-flag-icons", "3x2");
const dest = path.join("public", "flags");
if (!fs.existsSync(src)) {
  console.warn("copy-flags: country-flag-icons not installed yet — skipping");
  process.exit(0);
}
fs.mkdirSync(dest, { recursive: true });
let n = 0;
for (const f of fs.readdirSync(src)) {
  if (!f.endsWith(".svg")) continue;
  fs.copyFileSync(path.join(src, f), path.join(dest, f));
  n++;
}
console.log(`copy-flags: ${n} flags → public/flags`);
