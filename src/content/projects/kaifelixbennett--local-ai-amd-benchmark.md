---
repo: "KaiFelixBennett/local-ai-amd-benchmark"
name: "local-ai-amd-benchmark"
description: "Usability benchmark for local LLMs on AMD hardware (RDNA4 + Strix Halo) — agentic throughput, self-repair counts and context-depth decay, all parsed from llama.cpp server logs"
readmeQualityOk: true
url: "https://github.com/KaiFelixBennett/local-ai-amd-benchmark"
homepage: "https://benchmark.securesight.ai"
language: "TypeScript"
languages: ["TypeScript", "JavaScript"]
languagePcts: [72, 21]
topics: ["amd", "benchmark", "llama-cpp", "llm", "local-llm", "qwen", "rdna4", "rocm-alternative", "strix-halo", "vulkan"]
stars: 8
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 1
createdAt: "2026-09-03T10:39:12Z"
lastCommitAt: "2026-12-21T11:03:23Z"
lastReleaseAt: "2026-10-05T11:14:05Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 85
undervaluedScore: 52
maintainers: ["KaiFelixBennett"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1355837315/594848b1-caca-47f7-addc-36e6b26a5a46"
---

tried out first hand on local, affordable AMD hardware.</p>

in 6 h 39 min without a single “continue”: 30.65 t/s, quality 33 of 40.<br>

## At a glance

Every local model got one of two prompts, in VS Code Copilot Chat, in the agent pi or in Claude Code, and then
worked on its own against a local server: `llama-server`, Strata, Abyss, radiance and Kapitsa in two runs each,
Halogen and Paiton in one each. What it
shipped is a playable game. What the server log recorded is what it cost, and two
independent scripts re-derive every agent run figure from those logs. Each run has its own
page on
**[benchmark.securesight.ai](https://benchmark.securesight.ai)** with a video, the playable
build and the launch line or server setup to copy.

**My pick by task and hardware**

**[DeepSeek-V4.1-Flash-1017](https://benchmark.securesight.ai/m/deepseek-v41-flash-1017/en?lauf=deepseek-v41-flash-moorhuhn-abyss-r9700-cachyos-pi)** · IQ2_XXS · Abyss<br>

**30.65 t/s** decode median, 478 responses<br>
**33 / 40** quality, confirmed<br>
6 h 39 min in one go, no “continue”<br>
8 test files with 1,006 lines
