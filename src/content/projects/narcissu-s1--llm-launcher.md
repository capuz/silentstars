---
repo: "Narcissu-s1/llm-launcher"
name: "llm-launcher"
description: "Local large language model one-click launcher · Visual configuration for llama.cpp · Built-in chat testing and runtime monitoring"
originalDescription: "本地大语言模型一键启动器 · 可视化配置 llama.cpp · 内置聊天测试与运行时监控"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/Narcissu-s1/llm-launcher"
language: "Python"
languages: ["Python"]
languagePcts: [98]
stars: 9
forks: 0
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 1
createdAt: "2026-05-30T09:24:46Z"
lastCommitAt: "2026-12-24T10:47:20Z"
lastReleaseAt: "2026-12-24T10:48:32Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 58
undervaluedScore: 14
maintainers: ["Narcissu-s1"]
openGraphImageUrl: "https://opengraph.githubassets.com/286e089cb39ac535e4ea60b589bb786d7cd960f64380582cc4aa5bb846e3df20/Narcissu-s1/llm-launcher"
---

Local large language model one-click launcher ·
Visual configuration for llama.cpp ·
Built-in chat testing and runtime monitoring

---

## v1.4.0 Highlights

- **Auto-tuning** — The former Bench page is now Auto-tuning. You can test a single parameter on its own or search through parameters in sequence. It supports setting a minimum free VRAM, per-slot context, and concurrency requirements, and by default prioritizes sustained generation speed.
- **Validation and application** — Candidate configurations are independently re-tested, showing the actual number of GPU offloaded layers and remaining VRAM headroom. After passing validation, you can backfill, revert, or save as a new preset.
- **Embedding models and caching** — Supports embedding services, pooling modes, and model aliases, and adds controls for KV cache, session cache, and speculative decoding.

In older presets, the speculative decoding type `none` now explicitly disables speculative decoding. If you only want to specify a draft model and let the engine choose the method, use `auto` instead.

---
