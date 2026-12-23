// Generates the profile cards in ../assets. Run: node build/generate.mjs
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const here = dirname(fileURLToPath(import.meta.url));
const out = join(here, "..", "assets");
mkdirSync(out, { recursive: true });

const C = {
  bg: "#0a0a0a", panel: "#0f0f0f", border: "#1f1f1f", hair: "#1c1c1c",
  label: "#5e5e5e", muted: "#8c8c8c", soft: "#bdbdbd", text: "#ededed", gold: "#c9a96e",
};
const W = 1200, X0 = 64, X1 = 1136;

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const style = (extra = "") => `<style>
    text { font-family: 'Helvetica Neue', 'Segoe UI', Helvetica, Arial, sans-serif; }
    .lbl { font-size: 16px; font-weight: 500; letter-spacing: 4px; }
    .cap { font-size: 13px; font-weight: 500; letter-spacing: 3px; }
    .up   { animation: up 1.1s cubic-bezier(.16,1,.3,1) both; }
    .fade { animation: fade 1.3s ease both; }
    @keyframes up   { from { opacity: 0; transform: translateY(14px) } to { opacity: 1; transform: none } }
    @keyframes fade { from { opacity: 0 } to { opacity: 1 } }
    ${extra}
  </style>`;

const card = (h, body, extraStyle = "", defs = "") => `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${h}" viewBox="0 0 ${W} ${h}">
  ${defs ? `<defs>${defs}</defs>` : ""}
  ${style(extraStyle)}
  <rect width="${W}" height="${h}" rx="18" fill="${C.bg}"/>
  <rect x="0.5" y="0.5" width="${W - 1}" height="${h - 1}" rx="18" fill="none" stroke="${C.border}"/>
${body}
</svg>
`;

const delay = (s) => `style="animation-delay:${s}s"`;
const label = (x, y, t, fill = C.label, anchor = "start") =>
  `<text x="${x}" y="${y}" class="lbl" fill="${fill}" text-anchor="${anchor}">${esc(t)}</text>`;

// ---------- header ----------
{
  const meta = [
    ["BASED IN", "Poland"],
    ["DISCIPLINES", "Video · Design · Games · Code"],
    ["CURRENTLY", "Learning Rust"],
    ["ON GITHUB SINCE", "2019"],
  ];
  const cols = [X0, 300, 700, 930];
  const metaSvg = meta.map(([k, v], i) => `  <g class="up" ${delay(1.2 + i * 0.12)}>
    <text x="${cols[i]}" y="356" class="cap" fill="${C.label}">${esc(k)}</text>
    <text x="${cols[i]}" y="390" font-size="22" fill="${i === 2 ? C.gold : C.soft}">${esc(v)}</text>
  </g>`).join("\n");

  const defs = `
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#121212"/><stop offset="1" stop-color="#060606"/></linearGradient>
    <linearGradient id="sheen" x1="0" x2="1"><stop offset="0" stop-color="${C.gold}" stop-opacity="0"/><stop offset=".5" stop-color="${C.gold}" stop-opacity=".9"/><stop offset="1" stop-color="${C.gold}" stop-opacity="0"/></linearGradient>
    <clipPath id="rule"><rect x="${X0}" y="300" width="${X1 - X0}" height="1"/></clipPath>`;
  const extra = `
    .line  { transform-origin: ${X0}px 0; animation: draw 1.6s cubic-bezier(.65,0,.35,1) .6s both; }
    .dot   { animation: pulse 3s ease-in-out 2s infinite; }
    .glide { animation: glide 8s ease-in-out 2.4s infinite; }
    @keyframes draw  { from { transform: scaleX(0) } to { transform: scaleX(1) } }
    @keyframes pulse { 0%,100% { opacity: 1 } 50% { opacity: .2 } }
    @keyframes glide { 0% { transform: translateX(-280px) } 55%,100% { transform: translateX(1200px) } }`;
  const body = `  <rect width="${W}" height="440" rx="18" fill="url(#bg)"/>
  <rect x="0.5" y="0.5" width="${W - 1}" height="439" rx="18" fill="none" stroke="${C.border}"/>
  <g class="fade" ${delay(0.1)}>
    ${label(X0, 78, "DZEJKUBINEK")}
    <circle class="dot" cx="976" cy="72" r="4" fill="${C.gold}"/>
    ${label(X1, 78, "VIBE CODER", C.muted, "end")}
  </g>
  <g class="fade" ${delay(0.2)}>
    <rect x="${X0 + 0.5}" y="118.5" width="127" height="127" rx="14" fill="${C.panel}" stroke="#2a2a2a"/>
    <text x="${X0 + 64}" y="200" text-anchor="middle" font-size="50" font-weight="300" letter-spacing="1" fill="${C.text}">JK</text>
    <rect x="${X0 + 48}" y="218" width="32" height="2" fill="${C.gold}"/>
  </g>
  <text x="232" y="194" font-size="78" font-weight="300" letter-spacing="-2" fill="${C.text}" class="up" ${delay(0.3)}>Jakub Krasiński</text>
  <text x="236" y="238" font-size="23" fill="${C.muted}" class="up" ${delay(0.5)}>Video Editor  ·  Graphic Designer  ·  Game Designer  ·  Developer</text>
  <rect class="line" x="${X0}" y="300" width="${X1 - X0}" height="1" fill="#262626"/>
  <g clip-path="url(#rule)"><rect class="glide" x="${X0}" y="300" width="280" height="1" fill="url(#sheen)"/></g>
${metaSvg}`;
  writeFileSync(join(out, "header.svg"), card(440, body, extra, defs));
}

// ---------- disciplines ----------
{
  const items = [
    ["Video Editing", ["Cutting, pacing and finishing,", "from raw footage to final export."], "DAVINCI RESOLVE"],
    ["Graphic Design", ["Raster and vector work, from", "single assets to full visual sets."], "PHOTOSHOP  ·  VECTOR"],
    ["Game Design", ["Building worlds in Unreal Engine,", "with a focus on landscaping."], "UNREAL ENGINE  ·  LANDSCAPING"],
    ["Development", ["Tools, overlays and automations", "built around real production needs."], "C++  ·  PYTHON  ·  JS  ·  HTML  ·  CSS"],
  ];
  const pw = 524, ph = 210, gx = 1072 - 2 * pw;
  const panels = items.map(([title, lines, tools], i) => {
    const x = X0 + (i % 2) * (pw + gx), y = 104 + Math.floor(i / 2) * (ph + gx);
    return `  <g class="up" ${delay(0.2 + i * 0.12)}>
    <rect x="${x + 0.5}" y="${y + 0.5}" width="${pw - 1}" height="${ph - 1}" rx="12" fill="${C.panel}" stroke="${C.hair}"/>
    <text x="${x + 32}" y="${y + 46}" class="cap" fill="${C.gold}">0${i + 1}</text>
    <text x="${x + pw - 32}" y="${y + 46}" class="cap" fill="${C.label}" text-anchor="end">${esc(tools)}</text>
    <text x="${x + 32}" y="${y + 96}" font-size="32" font-weight="300" letter-spacing="-0.5" fill="${C.text}">${esc(title)}</text>
    <text x="${x + 32}" y="${y + 140}" font-size="20" fill="${C.muted}">${esc(lines[0])}</text>
    <text x="${x + 32}" y="${y + 168}" font-size="20" fill="${C.muted}">${esc(lines[1])}</text>
  </g>`;
  }).join("\n");
  const h = 104 + 2 * ph + gx + 56;
  writeFileSync(join(out, "disciplines.svg"), card(h, `  <g class="fade">${label(X0, 70, "DISCIPLINES")}</g>\n${panels}`));
}

// ---------- toolkit ----------
{
  const tools = [
    ["davinciresolve", "RESOLVE"], ["adobephotoshop", "PHOTOSHOP"], ["unrealengine", "UNREAL"],
    ["cplusplus", "C++"], ["python", "PYTHON"], ["javascript", "JS"], ["html5", "HTML"],
    ["css3", "CSS"], ["nodedotjs", "NODE"], ["obsstudio", "OBS"], ["rust", "RUST"],
  ];
  const step = (X1 - X0) / tools.length;
  const cells = tools.map(([id, name], i) => {
    const svg = readFileSync(join(here, "icons", `${id}.svg`), "utf8");
    const d = svg.match(/<path d="([^"]+)"/)[1];
    const cx = X0 + step * i + step / 2;
    const learning = id === "rust";
    const fill = learning ? C.gold : C.soft;
    return `  <g class="up" ${delay(0.15 + i * 0.06)}>
    <path transform="translate(${cx - 20} 112) scale(${40 / 24})" fill="${fill}" d="${d}"/>
    <text x="${cx}" y="190" font-size="12" font-weight="500" letter-spacing="1.5" fill="${learning ? C.gold : C.label}" text-anchor="middle">${name}</text>${learning ? `
    <text x="${cx}" y="212" font-size="12" letter-spacing="2" fill="${C.label}" text-anchor="middle">LEARNING</text>` : ""}
  </g>`;
  }).join("\n");
  writeFileSync(join(out, "toolkit.svg"), card(256, `  <g class="fade">${label(X0, 70, "TOOLKIT")}</g>\n${cells}`));
}

// ---------- vibe coding ----------
{
  const steps = [
    ["IDEA", "I decide what gets built", "and what it should feel like."],
    ["DIRECTION", "References, constraints,", "a clear brief for the model."],
    ["BUILD", "AI writes the code,", "fast and in small steps."],
    ["REVIEW", "I test, break and refine", "until it actually works."],
  ];
  const cw = (X1 - X0) / 4;
  const row = steps.map(([t, a, b], i) => {
    const x = X0 + i * cw;
    return `  <g class="up" ${delay(0.8 + i * 0.12)}>
    <rect x="${x}" y="296" width="${cw - 24}" height="1" fill="${i === 3 ? C.gold : "#262626"}"/>
    <text x="${x}" y="334" class="cap" fill="${C.gold}">0${i + 1}<tspan fill="${C.soft}" dx="12">${t}</tspan></text>
    <text x="${x}" y="368" font-size="18" fill="${C.muted}">${esc(a)}</text>
    <text x="${x}" y="394" font-size="18" fill="${C.muted}">${esc(b)}</text>
  </g>`;
  }).join("\n");
  const body = `  <g class="fade">${label(X0, 70, "VIBE CODING")}</g>
  <g class="fade" ${delay(0.2)}>
    <rect x="${X0}" y="102" width="2" height="54" fill="${C.gold}"/>
    <text x="${X0 + 28}" y="146" font-size="44" font-weight="300" letter-spacing="-0.8" fill="${C.text}">Tokens are meant to be burned.</text>
  </g>
  <g class="fade" ${delay(0.5)}>
    <text x="${X0}" y="212" font-size="22" fill="${C.muted}">Most of my code is written together with AI. I'm not a hardcore programmer</text>
    <text x="${X0}" y="244" font-size="22" fill="${C.muted}">and I don't pretend to be one. I know what I want to make, and I ship it.</text>
  </g>
${row}`;
  writeFileSync(join(out, "vibe.svg"), card(448, body));
}

// ---------- project ----------
{
  // abstract quiz overlay mockup on the right
  const mx = 744, my = 64, mw = 392, mh = 232;
  const ans = [0, 1, 2, 3].map((i) => {
    const ax = mx + 24 + (i % 2) * 176, ay = my + 120 + Math.floor(i / 2) * 44;
    const hot = i === 2;
    return `<rect x="${ax}" y="${ay}" width="168" height="34" rx="6" fill="${hot ? "#1d1912" : "#141414"}" stroke="${hot ? C.gold : "#2a2a2a"}"/>
      <rect x="${ax + 14}" y="${ay + 15}" width="${[70, 96, 82, 58][i]}" height="4" rx="2" fill="${hot ? C.gold : "#3a3a3a"}"/>`;
  }).join("\n      ");
  const body = `  <g class="fade" ${delay(0.1)}>
    ${label(X0, 70, "SELECTED WORK")}
    <text x="${X0}" y="142" font-size="40" font-weight="300" letter-spacing="-0.6" fill="${C.text}">Teleturniej Overlay <tspan fill="${C.gold}">→</tspan></text>
    <text x="${X0}" y="186" font-size="21" fill="${C.muted}">Game show overlay system for OBS Studio.</text>
    <text x="${X0}" y="214" font-size="21" fill="${C.muted}">Quiz, grid and family feud style rounds, live over Socket.IO.</text>
    <text x="${X0}" y="276" class="cap" fill="${C.label}">NODE.JS  ·  SOCKET.IO  ·  OBS STUDIO</text>
  </g>
  <g class="up" ${delay(0.4)}>
    <rect x="${mx + 0.5}" y="${my + 0.5}" width="${mw - 1}" height="${mh - 1}" rx="12" fill="${C.panel}" stroke="#262626"/>
    <circle cx="${mx + 22}" cy="${my + 22}" r="4" fill="#2a2a2a"/><circle cx="${mx + 36}" cy="${my + 22}" r="4" fill="#2a2a2a"/><circle cx="${mx + 50}" cy="${my + 22}" r="4" fill="#2a2a2a"/>
    <rect x="${mx + 24}" y="${my + 50}" width="344" height="54" rx="8" fill="#141414" stroke="#2a2a2a"/>
    <rect x="${mx + 44}" y="${my + 66}" width="210" height="6" rx="3" fill="#4a4a4a"/>
    <rect x="${mx + 44}" y="${my + 82}" width="140" height="6" rx="3" fill="#333333"/>
      ${ans}
  </g>`;
  writeFileSync(join(out, "project-teleturniej.svg"), card(360, body));
}

// ---------- footer ----------
{
  const body = `  <g class="fade" ${delay(0.2)}>
    <text x="${W / 2}" y="92" text-anchor="middle" font-size="28" font-weight="300" font-style="italic" fill="${C.soft}">“Culture shouldn't exist only for those who can afford it.”</text>
    <rect x="${W / 2 - 16}" y="122" width="32" height="1" fill="${C.gold}"/>
    <text x="${W / 2}" y="156" text-anchor="middle" class="cap" fill="${C.label}">HAKITA</text>
  </g>`;
  writeFileSync(join(out, "footer.svg"), card(210, body));
}

console.log("generated");
