// Builds public/index.html from kill-your-ai-bill.html (the page source, also published as a Claude artifact).
import { readFileSync, writeFileSync } from "node:fs";

const src = readFileSync(new URL("../kill-your-ai-bill.html", import.meta.url), "utf8");
const cut = src.indexOf("</style>") + "</style>".length;
const head = src.slice(0, cut).replace(/<meta name="claude:viewport-fit-sides"[^>]*>\n?/, "");
const body = src.slice(cut).trim();

const site = (process.env.SITE_URL || "").replace(/\/$/, "");
const title = "Kill Your AI Bill";
const desc = "Every AI subscription you can stop paying for: 49 guides on local LLMs, cheap plans, prompts and hardware, with commands and repos.";

const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="description" content="${desc}">
<meta name="theme-color" content="#0E1013">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="icon" href="/favicon-32.png" sizes="32x32" type="image/png">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">
<meta property="og:type" content="website">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${desc}">
<meta property="og:image" content="${site}/og.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:site" content="@starmexxx">
<meta name="twitter:title" content="${title}">
<meta name="twitter:description" content="${desc}">
<meta name="twitter:image" content="${site}/og.png">
${head}
<style>:root { padding-top: env(safe-area-inset-top, 0px); padding-bottom: env(safe-area-inset-bottom, 0px); } [hidden] { display: none !important; } img { max-width: 100%; }</style>
</head>
<body>
${body}
</body>
</html>
`;
writeFileSync(new URL("../public/index.html", import.meta.url), html);
console.log("built public/index.html", html.length, "bytes");
