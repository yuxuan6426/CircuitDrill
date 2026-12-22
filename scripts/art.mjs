import { mkdir, writeFile, readFile } from "node:fs/promises";
const write = process.argv[2] === "--write";
const palettes = {
  light: {
    paper: "#FFFFFF",
    grid: "#F1F5F9",
    ink: "#0F172A",
    type: "#0F172A",
    muted: "#475569",
    line: "#CBD5E1",
    signal: "#C2410C",
    wash: "#FFF7ED",
    blue: "#1E3A5F",
  },
  dark: {
    paper: "#0B1120",
    grid: "#162033",
    ink: "#E2E8F0",
    type: "#F8FAFC",
    muted: "#CBD5E1",
    line: "#334155",
    signal: "#F97316",
    wash: "#2A1508",
    blue: "#83D4FA",
  },
};
const dir = new URL("../public/guide/assets/", import.meta.url);
if (write) await mkdir(dir, { recursive: true });
const geometry = (x, y, w, h) => `x="${x}" y="${y}" width="${w}" height="${h}"`;
function svg(p, w, h, label, body) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="${label}">
<title>${label}</title>
<defs>
 <pattern id="swiss-grid" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M24 0H0V24" fill="none" stroke="${p.grid}" stroke-width="1.8"/></pattern>
 <marker id="arrow" viewBox="0 0 10 10" refX="10" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10Z" fill="${p.ink}"/></marker>
 <style>text{font-family:"Segoe UI","PingFang SC","Microsoft YaHei","Noto Sans SC",system-ui,sans-serif;fill:${p.type}}.mono{font-family:"Cascadia Code",Consolas,monospace}.muted{fill:${p.muted}}.signal{fill:${p.signal}}.navy{fill:${p.blue}}</style>
</defs>
<rect width="${w}" height="${h}" fill="${p.paper}"/><rect width="${w}" height="${h}" fill="url(#swiss-grid)"/>
<rect ${geometry(1, 1, w - 2, h - 2)} fill="none" stroke="${p.ink}" stroke-width="1.5"/>
${body}
</svg>
`;
}
function corners(p, x, y, w, h) {
  return `<path d="M${x - 3} ${y + 14}v-17h17M${x + w - 14} ${y - 3}h17v17M${x - 3} ${y + h - 14}v17h17M${x + w - 14} ${y + h + 3}h17v-17" stroke="${p.signal}" stroke-width="4" fill="none"/>`;
}
function cover(p, en) {
  const wave = (v, y) =>
    v
      .split("")
      .map((b, i) => `${i ? "V" : "M706 "}${y - (b === "1" ? 26 : 0)}h51`)
      .join("");
  const time = Array.from(
    { length: 9 },
    (_, i) =>
      `<path d="M${706 + i * 51} 86V251" stroke="${p.line}" stroke-dasharray="4 5"/>`,
  ).join("");
  const traces = ["00001111", "00110011", "01010101"]
    .map(
      (row, i) =>
        `<text x="666" y="${121 + 57 * i}" class="mono navy" font-size="24">${"ABC"[i]}</text><path d="${wave(row, 121 + 57 * i)}" fill="none" stroke="${p.blue}" stroke-width="3.2"/>`,
    )
    .join("");
  return svg(
    p,
    1200,
    320,
    en
      ? "CircuitDrill · Read the question, then check each step. Three input traces for exercise 8.16."
      : "CircuitDrill · 电子线路，从题面到推导。第 8.16 题的三路输入时序。",
    `
<rect x="45" y="42" width="14" height="14" fill="${p.signal}"/>
<text x="74" y="56" class="mono navy" font-size="19" font-weight="600" letter-spacing="1.2">FIG. 01  /  ELECTRONIC CIRCUITS</text>
<text x="39" y="158" font-size="86" letter-spacing="-3" font-weight="700">CircuitDrill</text>
<text x="45" y="215" font-size="${en ? 29 : 31}" font-weight="500">${en ? "Try the question. Check your steps." : "电子线路 · 先读题，再核对推导"}</text>
<path d="M46 248H553" stroke="${p.line}" stroke-width="1.5"/>
<text x="46" y="283" class="mono muted" font-size="20">node cli.mjs show <tspan class="signal" font-weight="700">8.16</tspan></text>
<rect ${geometry(622, 35, 532, 250)} fill="${p.paper}" stroke="${p.ink}" stroke-width="2.2"/>
${corners(p, 622, 35, 532, 250)}
<text x="652" y="70" font-size="21" font-weight="600">${en ? "8.16   /   Full adder inputs" : "8.16   /   全加器输入"}</text>
<text x="1120" y="70" text-anchor="end" class="mono signal" font-size="20" font-weight="700">ABC = 101</text>
<rect ${geometry(961, 84, 51, 171)} fill="${p.wash}"/>
${time}
${traces}
<path d="M986.5 83V254" stroke="${p.signal}" stroke-width="2" stroke-dasharray="3 4"/>
<g fill="${p.signal}" stroke="${p.paper}" stroke-width="2"><circle cx="986.5" cy="95" r="6.2"/><circle cx="986.5" cy="178" r="6.2"/><circle cx="986.5" cy="209" r="6.2"/></g>
<path d="M706 262H1114" marker-end="url(#arrow)" stroke="${p.ink}" stroke-width="1.6"/><text x="1123" y="269" font-size="19" font-style="italic">t</text>`,
  );
}
function flow(p, en) {
  const right = [
    [en ? "Practice" : "浏览器练习", "?q=8.16"],
    [en ? "Offline lookup" : "离线查题", "cli.mjs show"],
    [en ? "Discovery" : "检索目录", "questions.json"],
  ]
    .map(
      (
        [title, cmd],
        i,
      ) => `<rect ${geometry(625, 86 + 100 * i, 242, 80)} fill="${p.paper}" stroke="${p.ink}" stroke-width="1.5"/>
 <text x="646" y="${119 + 100 * i}" font-size="24" font-weight="600">${title}</text><text x="646" y="${148 + 100 * i}" class="mono muted" font-size="20">${cmd}</text>`,
    )
    .join("\n");
  return svg(
    p,
    900,
    402,
    en
      ? "Source files feed one bank for practice, CLI and discovery."
      : "题源与三版解答合成题库，供练习、离线查题与检索目录使用。",
    `
<text x="32" y="47" class="mono signal" font-weight="700" font-size="21">FIG. 02</text>
<text x="155" y="47" font-size="25" font-weight="600">${en ? "One bank, three ways to use it" : "同一份题库，三种用法"}</text>
<text x="864" y="47" class="mono muted" text-anchor="end" font-size="18">CIRCUITDRILL</text>
<path d="M32 66H868" stroke="${p.line}" stroke-width="1.5"/>
<rect ${geometry(33, 165, 210, 122)} stroke="${p.ink}" stroke-width="1.5" fill="${p.paper}"/>
<text x="53" y="201" font-size="24" font-weight="600">${en ? "Course files" : "课程材料"}</text>
<text x="53" y="236" font-size="20" class="muted">${en ? "Questions" : "题面与出处"}</text>
<text x="53" y="264" font-size="20" class="muted">${en ? "Three answers" : "三种解答版本"}</text>
<rect ${geometry(319, 165, 214, 122)} stroke="${p.ink}" stroke-width="2.2" fill="${p.wash}"/>
${corners(p, 319, 165, 214, 122)}
<text x="426" y="215" font-size="26" text-anchor="middle" font-weight="650">${en ? "Shared bank" : "题库"}</text>
<text x="426" y="253" font-size="23" class="mono signal" text-anchor="middle">bank.json</text>
${right}
<g fill="none" stroke="${p.ink}" stroke-width="2.3" marker-end="url(#arrow)" stroke-linejoin="miter"><path d="M243 226H318"/><path d="M533 226H624"/><path d="M579 226V126H624"/><path d="M579 226V326H624"/></g>
<circle cx="579" cy="226" r="4" fill="${p.ink}"/>`,
  );
}
for (const [theme, p] of Object.entries(palettes)) {
  for (const lang of ["zh", "en"]) {
    for (const [name, make] of Object.entries({ cover, flow })) {
      const path = new URL(name + "-" + lang + "-" + theme + ".svg", dir),
        text = make(p, lang === "en");
      if (write) await writeFile(path, text);
      else if ((await readFile(path, "utf8")).replaceAll("\r\n", "\n") !== text)
        throw Error("Run npm run art:sync to update " + path.pathname);
    }
  }
}
console.log(
  write
    ? "Wrote eight diagrams."
    : "Verified cover and flow diagrams in zh/en, light/dark.",
);
