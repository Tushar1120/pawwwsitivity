// On Windows, `next build` writes page data as __next.pet/edit/__PAGE__.txt (folders), but the browser asks for
// __next.pet.edit.__PAGE__.txt. Without this, moving between pages is slower on the live site. Does nothing elsewhere.
import { readdirSync, renameSync, rmSync, statSync } from "node:fs";
import { join, relative, sep } from "node:path";
const files = (d) => readdirSync(d).flatMap((f) => { const p = join(d, f); return statSync(p).isDirectory() ? files(p) : [p]; });
let n = 0;
const walk = (d) => {
  for (const f of readdirSync(d)) {
    const p = join(d, f); if (!statSync(p).isDirectory() || f === "_next") continue;
    if (!f.startsWith("__next.")) { walk(p); continue; }
    for (const x of files(p)) { renameSync(x, join(d, `${f}.${relative(p, x).split(sep).join(".")}`)); n++; }
    rmSync(p, { recursive: true });
  }
};
walk("out");
if (n) console.log(`Fixed ${n} page data file names.`);
