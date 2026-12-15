---
repo: "zackruce/antigravity-token-guard"
name: "antigravity-token-guard"
description: "Unified 5-layer zero-quality-loss token-saving & prompt-cache pipeline for Google Antigravity (App, CLI, IDE, ACP) — 4.15x fewer input tokens, 3.75x less uncached burn, 100% full-res Vision passthrough."
readmeQualityOk: true
url: "https://github.com/zackruce/antigravity-token-guard"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["ai-agents", "antigravity", "coding-agent", "context-management", "developer-tools", "gemini", "llm-optimization", "lsp", "mcp", "prompt-caching"]
stars: 24
forks: 3
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 2
recentReleases: 7
createdAt: "2026-12-13T17:39:02Z"
lastCommitAt: "2026-12-15T17:02:12Z"
lastReleaseAt: "2026-12-15T17:02:36Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 100
undervaluedScore: 32
maintainers: ["zackruce", "Hunther4"]
openGraphImageUrl: "https://opengraph.githubassets.com/e2571c88f7a70cd75f0a3642a48924275b35f318aeb8ce88baca456a77ab3f7c/zackruce/antigravity-token-guard"
---

One unified CLI · One cross-platform installer · Zero third-party Python dependencies · Works across <strong>App, CLI, IDE, and ACP</strong>.

---

## Why This Exists

In production Antigravity usage, **two silent failure modes burn >75% of your token quota** without improving answer quality by a single bit:

1. **Unbounded File Reads & Noisy Command Output:** Reading a 6,000-line file (`~29,075 tokens`) just to inspect a 40-line function—or dumping a 200-line compiler spam log into context—inflates the conversation window past `160k–200k` tokens, where every subsequent turn re-pays for that bloat.
2. **Prompt-Cache Cold Misses:** Editing `GEMINI.md`/MCP configs mid-session or pausing >5 minutes at `>100k` context invalidates the cached prefix. In our real 30-day audit of **7,913 steps**, **206 cold misses alone accounted for 46.9M uncached tokens (50.6% of all uncached burn)**.
