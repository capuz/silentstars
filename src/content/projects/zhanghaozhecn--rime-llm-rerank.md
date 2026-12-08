---
repo: "zhanghaozhecn/rime-llm-rerank"
name: "rime-llm-rerank"
description: "Squirrel (小狼毫) plugin that uses a local LLM to rerank candidates and gets the text before the cursor in real time via UIA"
originalDescription: "小狼毫插件，使用本地LLM重排候选，通过UIA实时获取光标上文"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/zhanghaozhecn/rime-llm-rerank"
language: "Lua"
languages: ["Lua", "C"]
languagePcts: [56, 29]
topics: ["chinese-input-method"]
stars: 11
forks: 2
openIssues: 0
closedIssues: 5
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-06-28T05:13:06Z"
lastCommitAt: "2026-12-08T13:42:06Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 100
undervaluedScore: 52
maintainers: []
openGraphImageUrl: "https://opengraph.githubassets.com/b19279821a3d7b7ae675dd1280e14e63e9347d5ca4096c311d65fde1a88c766a/zhanghaozhecn/rime-llm-rerank"
---

# RIME LLM Candidate Reranking (rime-llm-rerank)

> **2026-12-06 Native pass-through for the whole-sentence engine (in sync with the source version)**:
> - **Whole-sentence mode passes through by default**: removes the frequency ledger (Layer 1 query / whole-sentence commit posting), CE scoring, fused-score ranking, and span display-order reordering. The LLM handles only **beam sentence composition (candidate 1)** + **confident prefix (candidate 2)** + **short-code full-coverage co-listing** + **OOV injection**. All other candidates are passed through **in their original engine order and range**. The main cause of stutter on real devices (per-keystroke CE + 150ms budget wait + fusion) is also removed. The Layer 1 text-lookup frequency boost (root cause of the single-character flood for fen/fei/fan) is structurally eliminated. The candidate window now shows its final content on first display (the CE async two-stage refresh is eliminated at the root). W line `flags=nofreq`, debug window `S|engine_order`.
