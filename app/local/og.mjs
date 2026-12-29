// Draws public/og.png, the picture WhatsApp and Instagram show for a shared link. Run: node local/og.mjs
import { createRequire } from "node:module";
import { readFileSync } from "node:fs";
const need = createRequire(import.meta.url);
const ts = need("typescript"), sharp = need("sharp"), React = need("react"), { renderToStaticMarkup } = need("react-dom/server");
const load = (file, deps) => {
  const js = ts.transpileModule(readFileSync(new URL(file, import.meta.url), "utf8"), { compilerOptions: { module: "commonjs", jsx: "react", target: "es2022" } }).outputText;
  const m = { exports: {} }; new Function("require", "module", "exports", "React", js)((n) => deps[n] ?? need(n), m, m.exports, React); return m.exports;
};
const art = load("../src/components/art.tsx", {});
const html = renderToStaticMarkup(React.createElement(load("../src/components/Lane.tsx", { "./art": art }).Lane));
const fronts = [...html.matchAll(/<svg viewBox="0 0 100 200"[^>]*>(.*?)<\/svg><\/button>/gs)].map((m) => m[1].replace(/<g class="door">.*?<\/g>/gs, "").replace(/style="[^"]*"/g, ""));
if (fronts.length !== 4) throw new Error("Lane drawing changed: update local/og.mjs");
const faces = [["dog"], ["cat"], ["bird"], ["dog", ["#8a6244", "#5b3f2b"]]].map(([species, fur]) => renderToStaticMarkup(React.createElement(art.Face, { species, fur, inner: true })));
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630"><rect width="1200" height="630" fill="#dcebe0"/>
<path d="M0 60q300 50 600 16t600 6M0 78q330 44 630 18t570 0" fill="none" stroke="#54665b" stroke-width="2.5"/>
${fronts.map((f, i) => `<g transform="translate(${60 + i * 272} 26) scale(2.64)">${f}<svg x="30" y="152" width="40" height="46" viewBox="0 0 100 114">${faces[i]}</svg></g>`).join("")}
<rect y="554" width="1200" height="76" fill="#21352b"/></svg>`;
await sharp(Buffer.from(svg)).png({ palette: true }).toFile(new URL("../public/og.png", import.meta.url).pathname.replace(/^\/([A-Z]:)/, "$1"));
