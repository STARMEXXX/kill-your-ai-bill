// Generates the README infographics in docs/ from the CARDS data in kill-your-ai-bill.html.
// Run: node scripts/readme-assets.mjs
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import vm from "node:vm";

const root = new URL("../", import.meta.url);
const html = readFileSync(new URL("kill-your-ai-bill.html", root), "utf8");
const script = html.slice(html.indexOf("<script>") + 8, html.indexOf("/* ---------- helpers"));
const ctx = {};
vm.runInNewContext(script + "\nthis.CARDS = CARDS; this.CATS = CATS;", ctx);
const { CARDS, CATS } = ctx;
mkdirSync(new URL("docs/", root), { recursive: true });

const C = { bg: "#0E1013", card: "#15181C", inset: "#1B1F24", line: "#23272D", line2: "#33383F", fg: "#ECEEF0", soft: "#C7CBD1", muted: "#8D939B", accent: "#8E9CFF", red: "#F2585B", green: "#5FD49A", amber: "#E9A23B", teal: "#4FC7C7", pink: "#F07AB8", violet: "#C08BFF" };
const SANS = "-apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif";
const MONO = "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace";
const SERIF = "Georgia, 'Times New Roman', serif";
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const $ = n => "$" + Math.round(n).toLocaleString("en-US");
const write = (name, svg) => { writeFileSync(new URL("docs/" + name, root), svg.trim() + "\n"); console.log("docs/" + name); };
const frame = (w, h, inner) => `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" fill="none">
<rect width="${w}" height="${h}" rx="20" fill="${C.bg}"/><rect x=".5" y=".5" width="${w - 1}" height="${h - 1}" rx="19.5" stroke="${C.line}"/>
${inner}</svg>`;
const LOGO = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">
<rect width="64" height="64" rx="14" fill="${C.card}" stroke="${C.line2}"/>
<path d="M32 9v46" stroke="${C.fg}" stroke-width="5" stroke-linecap="round"/>
<path d="M43.5 21.5C41 18 37 16 32 16c-6.6 0-11 3.4-11 8.6 0 11.2 23 6.2 23 17.2 0 5.4-4.8 8.7-12 8.7-5.2 0-9.6-2-12.2-5.6" stroke="${C.fg}" stroke-width="6" stroke-linecap="round"/>
<path d="M12.5 51.5 51.5 12.5" stroke="${C.card}" stroke-width="13" stroke-linecap="round"/>
<path d="M12.5 51.5 51.5 12.5" stroke="${C.red}" stroke-width="6" stroke-linecap="round"/></g>`;

const subs = CARDS.filter(c => c.cat === "subs").sort((a, b) => (b.now - b.after) - (a.now - a.after));
const totNow = subs.reduce((s, c) => s + c.now, 0);
const totAfter = subs.reduce((s, c) => s + c.after, 0);
const withCode = CARDS.filter(c => c.body.some(b => b.t === "code" || b.t === "prompt")).length;
const counts = CARDS.reduce((m, c) => (m[c.cat] = (m[c.cat] || 0) + 1, m), {});

/* ---------- 1. banner ---------- */
{
  const stats = [[CARDS.length, "guides"], [subs.length, "subscriptions killed"], [withCode, "with code"], [counts.prompts, "copy-paste prompts"]];
  let sx = 64;
  const chips = stats.map(([n, l]) => {
    const w = 34 + String(n).length * 17 + l.length * 9.2;
    const g = `<rect x="${sx}" y="420" width="${w}" height="46" rx="23" fill="${C.card}" stroke="${C.line2}"/>
<text x="${sx + 20}" y="450" font-family="${SANS}" font-size="20" font-weight="700" fill="${C.fg}">${n}<tspan font-weight="400" fill="${C.soft}" dx="8">${esc(l)}</tspan></text>`;
    sx += w + 12; return g;
  }).join("\n");
  write("banner.svg", frame(1280, 510, `
<rect x="0" y="0" width="1280" height="6" rx="3" fill="${C.accent}"/>
${LOGO(64, 52, 0.9)}
<text x="134" y="94" font-family="${SANS}" font-size="28" font-weight="700" fill="${C.fg}">killaibill<tspan fill="${C.muted}" font-weight="500">.com</tspan></text>
<text x="64" y="160" font-family="${MONO}" font-size="16" letter-spacing="3.5" fill="${C.soft}">AI SUBSCRIPTIONS · LOCAL LLM · PROMPTS · HARDWARE</text>
<text x="60" y="232" font-family="${SERIF}" font-size="66" letter-spacing="-1.5" fill="${C.fg}">Every AI subscription</text>
<text x="60" y="304" font-family="${SERIF}" font-size="66" letter-spacing="-1.5" fill="${C.fg}">you can stop paying for</text>
<text x="64" y="380" font-family="${SANS}" font-size="38" font-weight="700" fill="${C.muted}">${$(totNow)}/mo</text>
<rect x="60" y="362" width="${$(totNow).length * 22 + 70}" height="6" rx="3" fill="${C.red}" transform="rotate(-3 160 365)"/>
<text x="${$(totNow).length * 22 + 150}" y="380" font-family="${SANS}" font-size="38" fill="${C.muted}">→</text>
<text x="${$(totNow).length * 22 + 200}" y="380" font-family="${SANS}" font-size="38" font-weight="700" fill="${C.green}">${$(totAfter)}/mo</text>
${chips}
<g transform="translate(1000 110)" opacity=".9">
${[0, 1, 2, 3].map(i => [0, 1, 2].map(j => `<rect x="${j * 64}" y="${i * 64}" width="54" height="54" rx="10" fill="${(i + j) % 3 === 0 ? C.inset : C.card}" stroke="${C.line}"/>`).join("")).join("")}
<rect x="64" y="64" width="54" height="54" rx="10" fill="${C.accent}"/>
<text x="91" y="98" text-anchor="middle" font-family="${SANS}" font-size="20" font-weight="700" fill="#0B0D14">+</text>
</g>`));
}

/* ---------- 2. bill chart ---------- */
{
  const x0 = 300, x1 = 1110, top = 128, rowH = 44;
  const max = Math.max(...subs.map(c => c.now));
  const sc = v => (v / max) * (x1 - x0);
  const rows = subs.map((c, i) => {
    const y = top + i * rowH;
    const wNow = sc(c.now), wAfter = Math.max(4, sc(c.after));
    return `<text x="64" y="${y + 21}" font-family="${SANS}" font-size="17" font-weight="600" fill="${C.fg}">${esc(c.name)}</text>
<text x="64" y="${y + 38}" font-family="${MONO}" font-size="12" fill="${C.muted}">${esc(c.kind.split(" · ")[0])}</text>
<rect x="${x0}" y="${y + 6}" width="${wNow}" height="26" rx="6" fill="${C.inset}" stroke="${C.line2}"/>
<line x1="${x0 + 4}" y1="${y + 19}" x2="${x0 + wNow - 4}" y2="${y + 19}" stroke="${C.red}" stroke-width="2" opacity=".75"/>
<rect x="${x0}" y="${y + 6}" width="${wAfter}" height="26" rx="6" fill="${C.green}"/>
<text x="${x0 + wNow + 14}" y="${y + 25}" font-family="${MONO}" font-size="15" fill="${C.muted}"><tspan text-decoration="line-through">${$(c.now)}</tspan> <tspan fill="${C.soft}">→</tspan> <tspan fill="${C.green}" font-weight="600">${$(c.after)}</tspan></text>`;
  }).join("\n");
  const h = top + subs.length * rowH + 110;
  write("bill-chart.svg", frame(1280, h, `
<text x="64" y="64" font-family="${MONO}" font-size="14" letter-spacing="3" fill="${C.muted}">MONTHLY BILL · BEFORE → AFTER</text>
<text x="64" y="100" font-family="${SERIF}" font-size="34" fill="${C.fg}">What each subscription costs after the swap</text>
<g transform="translate(900 52)"><rect width="14" height="14" rx="3" fill="${C.inset}" stroke="${C.line2}"/><text x="22" y="12" font-family="${SANS}" font-size="14" fill="${C.soft}">now</text>
<rect x="74" width="14" height="14" rx="3" fill="${C.green}"/><text x="96" y="12" font-family="${SANS}" font-size="14" fill="${C.soft}">after</text></g>
${rows}
<line x1="64" y1="${h - 78}" x2="1216" y2="${h - 78}" stroke="${C.line}"/>
<text x="64" y="${h - 36}" font-family="${SANS}" font-size="24" font-weight="700" fill="${C.fg}">Total <tspan fill="${C.muted}" text-decoration="line-through" dx="8">${$(totNow)}/mo</tspan><tspan dx="10" fill="${C.soft}">→</tspan><tspan dx="10" fill="${C.green}">${$(totAfter)}/mo</tspan></text>
<text x="1216" y="${h - 36}" text-anchor="end" font-family="${MONO}" font-size="16" fill="${C.soft}">saves ${$((totNow - totAfter) * 12)} a year</text>`));
}

/* ---------- 3. hardware map ---------- */
{
  const D = [
    { n: "Used RTX 3090", m: 24, bw: 936, p: 800, c: C.amber, lx: 16, ly: -18, price: "≈ $800" },
    { n: "RTX 5090", m: 32, bw: 1792, p: 1999, c: C.amber, lx: 22, ly: 6, price: "$1,999" },
    { n: "Mac mini M4 Pro", m: 64, bw: 273, p: 2000, c: C.accent, lx: -20, ly: 44, anchor: "middle", price: "≈ $2,000" },
    { n: "Mac Studio M4 Max", m: 128, bw: 546, p: 3500, c: C.accent, lx: 26, ly: -14, price: "≈ $3,500" },
    { n: "Mac Studio M3 Ultra", m: 512, bw: 819, p: 9500, c: C.accent, lx: 0, ly: -44, anchor: "middle", price: "≈ $9,500" },
    { n: "Ryzen AI Max+ 395", m: 128, bw: 256, p: 2000, c: C.red, lx: 40, ly: 30, price: "≈ $2,000" },
    { n: "DGX Spark", m: 128, bw: 273, p: 3999, c: C.green, lx: 34, ly: -10, price: "$3,999" }
  ];
  const X0 = 150, X1 = 1160, Y0 = 520, Y1 = 140;
  const lx = m => X0 + (Math.log2(m) - 4) / (Math.log2(640) - 4) * (X1 - X0);
  const ly = b => Y0 - b / 2000 * (Y0 - Y1);
  const grid = [16, 32, 64, 128, 256, 512].map(m => `<line x1="${lx(m)}" y1="${Y1}" x2="${lx(m)}" y2="${Y0}" stroke="${C.line}"/><text x="${lx(m)}" y="${Y0 + 28}" text-anchor="middle" font-family="${MONO}" font-size="14" fill="${C.muted}">${m} GB</text>`).join("")
    + [0, 500, 1000, 1500, 2000].map(b => `<line x1="${X0}" y1="${ly(b)}" x2="${X1}" y2="${ly(b)}" stroke="${C.line}"/><text x="${X0 - 14}" y="${ly(b) + 5}" text-anchor="end" font-family="${MONO}" font-size="14" fill="${C.muted}">${b}</text>`).join("");
  const dots = D.map(d => {
    const x = lx(d.m), y = ly(d.bw), r = 8 + Math.sqrt(d.p) / 4.2;
    const tx = x + d.lx, ty = y + d.ly, a = d.anchor || "start";
    return `<circle cx="${x}" cy="${y}" r="${r}" fill="${d.c}" fill-opacity=".22" stroke="${d.c}" stroke-width="2"/><circle cx="${x}" cy="${y}" r="3.5" fill="${d.c}"/>
<text x="${tx}" y="${ty}" text-anchor="${a}" font-family="${SANS}" font-size="16" font-weight="600" fill="${C.fg}">${esc(d.n)}</text>
<text x="${tx}" y="${ty + 19}" text-anchor="${a}" font-family="${MONO}" font-size="13" fill="${C.muted}">${d.m} GB · ${d.bw} GB/s · ${d.price}</text>`;
  }).join("\n");
  const legend = [["NVIDIA GPU", C.amber], ["Apple silicon", C.accent], ["AMD Strix Halo", C.red], ["NVIDIA GB10", C.green]]
    .map(([l, c], i) => `<g transform="translate(${64 + i * 190} 610)"><circle cx="8" cy="-5" r="7" fill="${c}" fill-opacity=".25" stroke="${c}" stroke-width="2"/><text x="24" y="0" font-family="${SANS}" font-size="15" fill="${C.soft}">${l}</text></g>`).join("");
  write("hardware-map.svg", frame(1280, 650, `
<text x="64" y="64" font-family="${MONO}" font-size="14" letter-spacing="3" fill="${C.muted}">HARDWARE MAP · BUBBLE SIZE = PRICE</text>
<text x="64" y="100" font-family="${SERIF}" font-size="34" fill="${C.fg}">Memory decides what fits. Bandwidth decides speed.</text>
${grid}
<text x="${(X0 + X1) / 2}" y="${Y0 + 56}" text-anchor="middle" font-family="${SANS}" font-size="14" fill="${C.soft}">Memory for models (log scale) → bigger models</text>
<text transform="translate(60 ${(Y0 + Y1) / 2}) rotate(-90)" text-anchor="middle" font-family="${SANS}" font-size="14" fill="${C.soft}">Bandwidth GB/s → faster tokens</text>
${dots}
${legend}
<text x="1216" y="610" text-anchor="end" font-family="${MONO}" font-size="13" fill="${C.muted}">tok/s ≈ bandwidth ÷ active weights</text>`));
}

/* ---------- 4. layers ---------- */
{
  const L = [
    ["1", "Prompt", "Wording, examples, output format", "System prompts · few-shot"],
    ["2", "Context", "What the model sees, and when", "RAG · summaries · caching"],
    ["3", "Tools", "What the model can do", "Function calling · MCP"],
    ["4", "Agents", "Loops: plan, act, check, retry", "Claude Code · Aider · OpenCode"],
    ["5", "Graph", "Steps and models as a state machine", "LangGraph · GraphRAG"]
  ];
  const rows = L.map((l, i) => {
    const y = 140 + i * 74, inset = (4 - i) * 26, last = i === 4;
    return `<rect x="${64 + inset}" y="${y}" width="${880 - inset * 2}" height="62" rx="12" fill="${last ? C.accent : C.card}" stroke="${last ? C.accent : C.line2}"/>
<text x="${92 + inset}" y="${y + 39}" font-family="${MONO}" font-size="15" fill="${last ? "#0B0D14" : C.muted}">L${l[0]}</text>
<text x="${140 + inset}" y="${y + 40}" font-family="${SANS}" font-size="22" font-weight="700" fill="${last ? "#0B0D14" : C.fg}">${l[1]}</text>
<text x="${270 + inset}" y="${y + 39}" font-family="${SANS}" font-size="15" fill="${last ? "#1C2040" : C.soft}">${esc(l[2])}</text>
<text x="${920 - inset}" y="${y + 39}" text-anchor="end" font-family="${MONO}" font-size="13" fill="${last ? "#1C2040" : C.muted}">${esc(l[3])}</text>`;
  }).join("\n");
  write("layers.svg", frame(1280, 540, `
<text x="64" y="64" font-family="${MONO}" font-size="14" letter-spacing="3" fill="${C.muted}">THE 5-LAYER MAP</text>
<text x="64" y="100" font-family="${SERIF}" font-size="34" fill="${C.fg}">From prompt engineering to graph engineering</text>
${rows}
<g transform="translate(990 140)">
<rect width="226" height="358" rx="14" fill="${C.card}" stroke="${C.line}"/>
<path d="M40 320 V50" stroke="${C.green}" stroke-width="3" stroke-linecap="round"/><path d="M30 64 40 48 50 64" stroke="${C.green}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
<text x="64" y="64" font-family="${SANS}" font-size="17" font-weight="700" fill="${C.fg}">Leverage</text>
<text x="64" y="88" font-family="${SANS}" font-size="14" fill="${C.soft}">and savings</text>
<text x="64" y="150" font-family="${SANS}" font-size="14" fill="${C.soft}">Each graph node</text>
<text x="64" y="170" font-family="${SANS}" font-size="14" fill="${C.soft}">picks its own model.</text>
<text x="64" y="210" font-family="${SANS}" font-size="14" fill="${C.soft}">Cheap steps run</text>
<text x="64" y="230" font-family="${SANS}" font-size="14" fill="${C.green}">locally, for free.</text>
<text x="64" y="270" font-family="${SANS}" font-size="14" fill="${C.soft}">Only the hard step</text>
<text x="64" y="290" font-family="${SANS}" font-size="14" fill="${C.soft}">pays for a frontier</text>
<text x="64" y="310" font-family="${SANS}" font-size="14" fill="${C.soft}">API.</text>
</g>`));
}

/* ---------- 5. sections ---------- */
{
  const colors = { subs: C.red, local: "#6AA8FF", prompts: C.accent, hardware: C.amber, api: C.violet, tools: C.teal, workflow: C.green };
  const blurb = { subs: "ChatGPT, Claude, Cursor, Midjourney", local: "Ollama, llama.cpp, MLX, vLLM", prompts: "Copy-paste, tuned for small models", hardware: "3090, EVO-X2, Mac mini, DGX Spark", api: "Kimi, GLM, free tiers, batch discounts", tools: "Claude Code router, agents, LiteLLM", workflow: "Calculator, graph map, hybrid stack" };
  const keys = Object.keys(CATS);
  const tiles = keys.map((k, i) => {
    const col = i < 4 ? i : i - 4, row = i < 4 ? 0 : 1;
    const w = row === 0 ? 279 : 376, x = 64 + col * (w + 12), y = 128 + row * 160;
    return `<rect x="${x}" y="${y}" width="${w}" height="148" rx="16" fill="${C.card}" stroke="${C.line}"/>
<rect x="${x + 20}" y="${y + 22}" width="10" height="10" rx="3" fill="${colors[k]}"/>
<text x="${x + 40}" y="${y + 32}" font-family="${MONO}" font-size="12" letter-spacing="2" fill="${C.muted}">${esc(CATS[k].toUpperCase())}</text>
<text x="${x + 20}" y="${y + 92}" font-family="${SANS}" font-size="52" font-weight="700" fill="${C.fg}">${counts[k] || 0}</text>
<text x="${x + 20}" y="${y + 126}" font-family="${SANS}" font-size="14" fill="${C.soft}">${esc(blurb[k])}</text>`;
  }).join("\n");
  write("sections.svg", frame(1280, 470, `
<text x="64" y="64" font-family="${MONO}" font-size="14" letter-spacing="3" fill="${C.muted}">WHAT'S INSIDE</text>
<text x="64" y="100" font-family="${SERIF}" font-size="34" fill="${C.fg}">${CARDS.length} cards in ${keys.length} sections. Each opens a full guide.</text>
${tiles}`));
}
