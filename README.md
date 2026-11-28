<div align="center">

<a href="https://kill-your-ai-bill.vercel.app"><img src="docs/banner.svg" alt="Kill Your AI Bill: every AI subscription you can stop paying for. $1,073/mo down to $42/mo." width="100%"></a>

<br>

<a href="https://kill-your-ai-bill.vercel.app"><img src="https://img.shields.io/badge/live_site-kill--your--ai--bill.vercel.app-8E9CFF?style=for-the-badge&labelColor=15181C" alt="Live site"></a>
<a href="https://x.com/starmexxx"><img src="https://img.shields.io/badge/follow-@starmexxx-ECEEF0?style=for-the-badge&logo=x&logoColor=ECEEF0&labelColor=15181C" alt="Follow on X"></a>

<img src="https://img.shields.io/badge/guides-49-5FD49A?style=flat-square&labelColor=15181C" alt="49 guides">
<img src="https://img.shields.io/badge/subscriptions_killed-11-F2585B?style=flat-square&labelColor=15181C" alt="11 subscriptions">
<img src="https://img.shields.io/badge/code_blocks-34_cards-8E9CFF?style=flat-square&labelColor=15181C" alt="34 cards with code">
<img src="https://img.shields.io/badge/prompts-7-C08BFF?style=flat-square&labelColor=15181C" alt="7 prompts">
<img src="https://img.shields.io/badge/article_views-13.5M+-E9A23B?style=flat-square&labelColor=15181C" alt="13.5M article views">
<img src="https://img.shields.io/badge/dependencies-0-4FC7C7?style=flat-square&labelColor=15181C" alt="Zero dependencies">

<br><br>

**[Open the site](https://kill-your-ai-bill.vercel.app)** ·
[What it kills](#-what-it-kills) ·
[Hardware](#-hardware) ·
[Quickstart](#-quickstart) ·
[Prompts](#-prompts) ·
[Graph map](#-the-5-layer-map) ·
[Articles](#-the-articles) ·
[Edit the site](#-edit-the-site)

</div>

<br>

ChatGPT Pro, Claude Max, Cursor, Midjourney, Perplexity, ElevenLabs. Each one has a cheaper replacement: a $19 coding plan, a free API tier, or an open model on a box under your desk. This repo is the site that collects all of them, with the exact commands, repos, prompts and hardware math.

Every card on the site opens a full guide. This README is the short version.

<br>

## 📸 The site

<table>
<tr>
<td width="50%"><a href="https://kill-your-ai-bill.vercel.app"><img src="docs/screens/home.jpg" alt="Home page with hero, total bill and biggest cuts strip"></a><br><sub><b>Home.</b> Total bill, biggest cuts, filters and search.</sub></td>
<td width="50%"><a href="https://kill-your-ai-bill.vercel.app"><img src="docs/screens/cards.jpg" alt="Cards grid with save badges, Worth it if and Know this"></a><br><sub><b>Cards.</b> Saving badge, who it suits, the catch.</sub></td>
</tr>
<tr>
<td width="50%"><a href="https://kill-your-ai-bill.vercel.app/#claude-max"><img src="docs/screens/guide.jpg" alt="Full guide for replacing Claude Max with Kimi or GLM"></a><br><sub><b>Full guide.</b> Stats, commands, links. Every card has one.</sub></td>
<td width="50%"><a href="https://kill-your-ai-bill.vercel.app/#calculator"><img src="docs/screens/calculator.jpg" alt="Interactive bill calculator"></a><br><sub><b>Calculator.</b> Tick what you pay, see payback.</sub></td>
</tr>
</table>

<img src="docs/sections.svg" alt="49 cards in 7 sections: 11 subscriptions, 10 local LLM, 7 prompts, 6 hardware, 5 cheap APIs, 3 agents and tools, 7 workflow and money" width="100%">

<br>

## 💸 What it kills

<img src="docs/bill-chart.svg" alt="Bar chart: each subscription's monthly cost before and after. Total $1,073 down to $42 a month, saving $12,372 a year." width="100%">

| Subscription | Now | After | Replacement | Setup | Guide |
|---|--:|--:|---|:-:|:-:|
| **Google AI Ultra** | $250 | ≈ $3 | Gemini API (free tier + pay per use) | 10 min | [open](https://kill-your-ai-bill.vercel.app/#google-ultra) |
| **ChatGPT Pro** | $200 | ≈ $5 | gpt-oss-120b on a 128 GB box + Open WebUI | 30 min | [open](https://kill-your-ai-bill.vercel.app/#chatgpt-pro) |
| **Cursor Ultra** | $200 | ≈ $10 | Cline / OpenCode on Kimi, GLM or Qwen3-Coder | 20 min | [open](https://kill-your-ai-bill.vercel.app/#cursor) |
| **Claude Max 20×** | $200 | $19 | Kimi K2 or GLM inside Claude Code | 5 min | [open](https://kill-your-ai-bill.vercel.app/#claude-max) |
| **Midjourney Pro** | $60 | ≈ $2 | FLUX / Qwen-Image in ComfyUI | 40 min | [open](https://kill-your-ai-bill.vercel.app/#midjourney) |
| **GitHub Copilot Pro+** | $39 | $0 | Continue + local Qwen2.5-Coder autocomplete | 10 min | [open](https://kill-your-ai-bill.vercel.app/#copilot) |
| **Runway Pro** | $35 | ≈ $3 | Wan 2.2 video in ComfyUI | 60 min | [open](https://kill-your-ai-bill.vercel.app/#video) |
| **Grammarly Pro** | $30 | $0 | Local 8B model + proofreading prompt | 5 min | [open](https://kill-your-ai-bill.vercel.app/#grammarly) |
| **ElevenLabs Creator** | $22 | $0 | Kokoro-82M, Chatterbox | 20 min | [open](https://kill-your-ai-bill.vercel.app/#elevenlabs) |
| **Perplexity Pro** | $20 | $0 | Perplexica + SearXNG | 25 min | [open](https://kill-your-ai-bill.vercel.app/#perplexity) |
| **Otter.ai Pro** | $17 | $0 | whisper.cpp + meeting-notes prompt | 10 min | [open](https://kill-your-ai-bill.vercel.app/#otter) |
| **Total** | **$1,073** | **≈ $42** | | | |

> [!NOTE]
> "After" for local models is electricity at $0.17/kWh, and assumes you own the hardware. Prices are ballparks from November 2026; check the vendor before you cancel or buy.

> [!IMPORTANT]
> **Claude Max is not cheaper on Claude's own API.** For heavy users, pay-per-token Opus costs more than Max. The saving comes from switching the model (Kimi, GLM) while keeping Claude Code, not from switching to the API.

<br>

## 🧭 Which path is yours?

```mermaid
flowchart TD
    A([What's your biggest AI bill?]) --> B{Mostly coding?}
    B -- Yes --> C{Own a GPU or<br/>64 GB+ Mac?}
    C -- No --> D["Kimi / GLM inside Claude Code<br/><b>$19/mo · 5 min</b>"]
    C -- Yes --> E["Qwen3-Coder-30B + Cline or OpenCode<br/><b>≈ $3/mo power</b>"]
    B -- No --> F{Chat, writing,<br/>research?}
    F -- Yes --> G{Ready to buy<br/>a box?}
    G -- No --> H["Gemini free tier + OpenRouter :free<br/><b>$0</b>"]
    G -- Yes --> I["128 GB box + gpt-oss-120b + Open WebUI<br/><b>≈ $2,000 once, ≈ $5/mo</b>"]
    F -- No --> J{Images, voice,<br/>transcripts?}
    J --> K["FLUX · Kokoro · Whisper<br/><b>all local, $0</b>"]

    classDef pick fill:#15181C,stroke:#8E9CFF,color:#ECEEF0
    classDef q fill:#1B1F24,stroke:#33383F,color:#C7CBD1
    class D,E,H,I,K pick
    class B,C,F,G,J q
```

<br>

## 🖥 Hardware

<img src="docs/hardware-map.svg" alt="Bubble chart of memory against bandwidth for 7 boxes: RTX 3090, RTX 5090, Mac mini M4 Pro, Mac Studio M4 Max, Mac Studio M3 Ultra, Ryzen AI Max+ 395, DGX Spark" width="100%">

| Box | Memory | Bandwidth | Price ≈ | Runs well | Article |
|---|--:|--:|--:|---|:-:|
| 🟧 **Used RTX 3090** | 24 GB | 936 GB/s | $700–900 | Qwen3-30B-A3B, very fast | [1.4M views](https://x.com/starmexxx/status/2066774915710112064) |
| 🟧 **RTX 5090** | 32 GB | 1,792 GB/s | $1,999 | 32B dense, fastest card | |
| 🟦 **Mac mini M4 Pro** | 64 GB | 273 GB/s | $2,000 | 30B MoE, silent, ≈ 5 W idle | [3M views](https://x.com/starmexxx/status/2061671111847280814) |
| 🟦 **Mac Studio M4 Max** | 128 GB | 546 GB/s | $3,500+ | 70B dense, 120B MoE | |
| 🟦 **Mac Studio M3 Ultra** | 512 GB | 819 GB/s | $9,500 | DeepSeek / Kimi class | |
| 🟥 **Ryzen AI Max+ 395** | 128 GB | 256 GB/s | $2,000 | Qwen3-235B at Q3, gpt-oss-120b | [1.6M views](https://x.com/starmexxx/status/2065859150140072261) |
| 🟩 **NVIDIA DGX Spark** | 128 GB | 273 GB/s | $3,999 | 120B class + full CUDA | [4.3M views](https://x.com/starmexxx/status/2058931770586767457) |

<details>
<summary><b>📐 Will the model fit? The one formula you need</b></summary>

<br>

```text
memory (GB) ≈ total params (B) × bits per weight ÷ 8 × 1.15
tokens/s    ≈ 0.5 × bandwidth (GB/s) ÷ (active params (B) × bits ÷ 8 + 1.5)
```

| Model | Total / active | Q4 size | Smallest box |
|---|---|--:|---|
| gpt-oss-20b | 21B / 3.6B | ≈ 13 GB | 16 GB laptop |
| Qwen3-30B-A3B | 30B / 3.3B | ≈ 18 GB | RTX 3090 |
| Qwen3-32B | 32B / 32B | ≈ 20 GB | RTX 3090 |
| Llama 3.3 70B | 70B / 70B | ≈ 42 GB | 2× 3090 or 64 GB Mac |
| gpt-oss-120b | 117B / 5.1B | ≈ 63 GB | 128 GB box |
| Qwen3-235B-A22B | 235B / 22B | ≈ 100 GB at Q3 | 128 GB box |
| DeepSeek V3 / R1 | 671B / 37B | ≈ 400 GB | Mac Studio 512 GB |

MoE models need memory for **all** experts but only read the **active** ones per token. That's why a 120B MoE runs faster than a 70B dense model.

The site has a live estimator: [kill-your-ai-bill.vercel.app/#fit](https://kill-your-ai-bill.vercel.app/#fit)

</details>

<br>

## ⚡ Quickstart

<details open>
<summary><b>1 · Claude Code on Kimi or GLM (5 minutes, no hardware)</b></summary>

```bash
# Kimi K2 via Moonshot
export ANTHROPIC_BASE_URL=https://api.moonshot.ai/anthropic
export ANTHROPIC_AUTH_TOKEN=sk-your-moonshot-key
claude

# or GLM via Z.ai
export ANTHROPIC_BASE_URL=https://api.z.ai/api/anthropic
export ANTHROPIC_AUTH_TOKEN=your-zai-key
claude
```

</details>

<details>
<summary><b>2 · Your own ChatGPT: Ollama + Open WebUI</b></summary>

```bash
curl -fsSL https://ollama.com/install.sh | sh        # macOS: get the app from ollama.com
ollama pull gpt-oss:20b                             # gpt-oss:120b on 128 GB boxes

docker run -d -p 3000:8080 \
  --add-host=host.docker.internal:host-gateway \
  -v open-webui:/app/backend/data \
  --name open-webui --restart always \
  ghcr.io/open-webui/open-webui:main
# open http://localhost:3000
```

</details>

<details>
<summary><b>3 · Mac: MLX server (fastest on Apple silicon)</b></summary>

```bash
pip install mlx-lm
mlx_lm.server --model mlx-community/Qwen3-30B-A3B-4bit --port 8080
# OpenAI-compatible API at http://localhost:8080/v1

sudo sysctl iogpu.wired_limit_mb=57344   # let the GPU use more of a 64 GB Mac
```

</details>

<details>
<summary><b>4 · Ryzen AI Max+ / EVO-X2: a 235B model with llama.cpp</b></summary>

```bash
git clone https://github.com/ggml-org/llama.cpp && cd llama.cpp
cmake -B build -DGGML_VULKAN=ON && cmake --build build -j

./build/bin/llama-server \
  -hf unsloth/Qwen3-235B-A22B-Instruct-2507-GGUF:UD-Q3_K_XL \
  -ngl 99 -c 16384 --jinja --port 8080
```

</details>

<details>
<summary><b>5 · Claude Code on a local model (claude-code-router)</b></summary>

```bash
npm install -g @anthropic-ai/claude-code @musistudio/claude-code-router
ccr code
```

```json
{
  "Providers": [{
    "name": "ollama",
    "api_base_url": "http://localhost:11434/v1/chat/completions",
    "api_key": "ollama",
    "models": ["qwen3-coder:30b"]
  }],
  "Router": { "default": "ollama,qwen3-coder:30b" }
}
```

</details>

<details>
<summary><b>6 · One endpoint for everything (LiteLLM)</b></summary>

```yaml
model_list:
  - model_name: coder              # free, local
    litellm_params:
      model: ollama_chat/qwen3-coder:30b
      api_base: http://localhost:11434
  - model_name: kimi               # cheap API
    litellm_params:
      model: moonshot/kimi-k2-0905-preview
      api_key: os.environ/MOONSHOT_API_KEY
```

```bash
pip install 'litellm[proxy]' && litellm --config config.yaml   # http://localhost:4000
```

</details>

<br>

## 🧠 Prompts

Small local models need tighter prompts than frontier models. The site has 7 copy-paste prompts; here are two.

<details open>
<summary><b>Local coding agent system prompt</b> · for Cline, Aider, OpenCode</summary>

```text
You are a careful senior engineer working in an existing codebase.

Rules:
1. Before editing, restate the task in one sentence and list the files you will touch.
2. Read a file before you change it. Never guess at code you have not seen.
3. Make the smallest change that solves the task. Do not reformat or rename unrelated code.
4. After each change, run the relevant test or build command and read the output.
5. If a command fails, fix the cause. Do not retry the same command unchanged.
6. If the task is ambiguous, ask one specific question instead of guessing.
7. When done, reply with: what changed, which files, and how you verified it.
```

</details>

<details>
<summary><b>Router prompt</b> · let a free local model decide what goes to a paid API</summary>

```text
Classify the task below. Reply with JSON only.

Use "local" for: summarising, extracting fields, rewriting, translating, simple code edits, formatting, classification.
Use "frontier" for: multi-file refactors, subtle bugs, math proofs, legal or medical judgement, tasks where a wrong answer is costly.

{"route": "local" | "frontier", "reason": "<one short sentence>"}

Task:
{task}
```

</details>

| Prompt | Replaces | On the site |
|---|---|:-:|
| Local coding agent | Cursor / Claude Max habits | [open](https://kill-your-ai-bill.vercel.app/#prompt-coder) |
| Research with citations | Perplexity Pro | [open](https://kill-your-ai-bill.vercel.app/#prompt-research) |
| Proofreading | Grammarly | [open](https://kill-your-ai-bill.vercel.app/#prompt-proof) |
| Router: local vs frontier | Paying frontier prices for easy tasks | [open](https://kill-your-ai-bill.vercel.app/#prompt-router) |
| Meeting notes | Otter summaries | [open](https://kill-your-ai-bill.vercel.app/#prompt-notes) |
| Image prompt formula | Midjourney | [open](https://kill-your-ai-bill.vercel.app/#prompt-image) |
| 7 rules for small models | Bad local results | [open](https://kill-your-ai-bill.vercel.app/#prompt-small) |

<br>

## 🕸 The 5-layer map

<img src="docs/layers.svg" alt="Five stacked layers: Prompt, Context, Tools, Agents, Graph. Leverage and savings grow toward the graph layer." width="100%">

In a graph, each node picks its own model. Cheap steps stay local and free; only the hard step pays.

```mermaid
flowchart LR
    T([Task]) --> R{"Router<br/>local 8B"}
    R -- easy --> L["Local model<br/>Qwen3 / gpt-oss<br/><b>$0</b>"]
    R -- hard --> F["Frontier API<br/>batch + cache<br/><b>−50%</b>"]
    L --> V{"Check<br/>tests / JSON"}
    F --> V
    V -- pass --> D([Done])
    V -- fail twice --> F

    classDef free fill:#15181C,stroke:#5FD49A,color:#ECEEF0
    classDef paid fill:#15181C,stroke:#F2585B,color:#ECEEF0
    classDef nd fill:#1B1F24,stroke:#33383F,color:#C7CBD1
    class L free
    class F paid
    class R,V nd
```

```python
from langgraph.graph import StateGraph, START, END

g = StateGraph(State)
g.add_node("plan", plan)   # cheap local model
g.add_node("act", act)     # expensive model only here
g.add_edge(START, "plan"); g.add_edge("plan", "act"); g.add_edge("act", END)
app = g.compile()
```

<br>

## 📰 The articles

The site is built from 8 long reads on X, **13.5M+ views** in total.

| Date | Article | Views | Guide |
|---|---|--:|:-:|
| May 25 | [How I went from $200/month to $2. One NVIDIA box](https://x.com/starmexxx/status/2058931770586767457) | **4.3M** | [DGX Spark](https://kill-your-ai-bill.vercel.app/#dgx) |
| Jun 2 | [How I went from $200/month to $3. One Apple box](https://x.com/starmexxx/status/2061671111847280814) | **3M** | [Mac mini](https://kill-your-ai-bill.vercel.app/#macmini) |
| Jun 13 | [GMKtec EVO-X2 runs a 235B model](https://x.com/starmexxx/status/2065859150140072261) | 1.6M | [EVO-X2](https://kill-your-ai-bill.vercel.app/#evox2) |
| Jun 16 | [One used GPU from eBay. My $200/month AI bill is gone](https://x.com/starmexxx/status/2066774915710112064) | 1.4M | [RTX 3090](https://kill-your-ai-bill.vercel.app/#gpu3090) |
| Jun 21 | [Miners farm AI tokens for near-free](https://x.com/starmexxx/status/2068704676199997759) | 1.1M | [Miners](https://kill-your-ai-bill.vercel.app/#miners) |
| Jun 26 | [Every device that kills your $200/month AI bill](https://x.com/starmexxx/status/2070482661110321540) | 1.3M | [Devices](https://kill-your-ai-bill.vercel.app/#devices) |
| Aug 1 | From prompt engineering to graph engineering | 371K | [Graph map](https://kill-your-ai-bill.vercel.app/#layers) |
| Aug 21 | Every way to kill your $439/month AI bill with $19 of Kimi | 432K | [Kimi](https://kill-your-ai-bill.vercel.app/#kimi) |

<br>

## 🛠 Edit the site

No framework, no dependencies. One HTML file holds every card; a build script wraps it for Vercel.

```mermaid
flowchart LR
    S["kill-your-ai-bill.html<br/><i>CARDS array</i>"] -->|node scripts/build.mjs| P["public/index.html<br/>+ icons, og.png"]
    S -->|node scripts/readme-assets.mjs| D["docs/*.svg<br/>README charts"]
    P -->|git push| V(["Vercel<br/>auto-deploy"])

    classDef f fill:#15181C,stroke:#33383F,color:#ECEEF0
    classDef v fill:#15181C,stroke:#8E9CFF,color:#ECEEF0
    class S,P,D f
    class V v
```

```text
kill-your-ai-bill/
├── kill-your-ai-bill.html     ← page source: styles, CARDS data, logic
├── scripts/
│   ├── build.mjs              ← wraps the page into public/index.html with meta tags
│   └── readme-assets.mjs      ← regenerates the charts in docs/ from CARDS
├── public/                    ← what Vercel serves
│   ├── index.html
│   ├── logo.svg · favicon.svg · favicon-32.png · apple-touch-icon.png
│   ├── icon-192.png · icon-512.png · site.webmanifest
│   └── og.png                 ← 1200×630 preview for X and other sites
├── docs/                      ← README images
└── vercel.json
```

**Add a card** by appending to the `CARDS` array:

```js
{
  id: "suno", cat: "subs", name: "Suno Pro", kind: "Suno · $10/mo",
  now: 10, after: 0, mins: 30,
  headline: "$10/mo → $0: open music models locally",
  desc: "…",
  worth: "You make background tracks, not radio hits.",
  know: "Check each model's license before commercial use.",
  foot: "Setup: 30 min · Needs: 16 GB GPU",
  body: [
    {t: "p", x: "Intro paragraph with **bold** and ~inline code~."},
    {t: "code", lang: "bash", x: `pip install …`},
    {t: "links", items: [["GitHub", "owner/repo", "https://github.com/owner/repo", "What it is"]]}
  ],
  rel: ["midjourney", "gpu3090"]
}
```

Block types: `p`, `h`, `ul`, `ol`, `note`, `stats`, `table`, `code`, `prompt`, `links`, `widget`, `articles`.

**Rebuild and ship:**

```bash
SITE_URL=https://kill-your-ai-bill.vercel.app node scripts/build.mjs
node scripts/readme-assets.mjs
git commit -am "Add Suno card" && git push      # Vercel deploys on push
```

<br>

---

<div align="center">

<img src="public/logo.svg" width="56" alt="Kill Your AI Bill logo">

**Stop paying $200 tiers for $20 work.**

[Open the site](https://kill-your-ai-bill.vercel.app) · [Follow @starmexxx](https://x.com/starmexxx)

<sub>Prices, limits and model ids change often. Everything here is a ballpark; check the source before you buy or cancel.</sub>

</div>
