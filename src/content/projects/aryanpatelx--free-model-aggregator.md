---
repo: "AryanPatelx/free-model-aggregator"
name: "free-model-aggregator"
description: "Zero-dependency Node.js 24 loopback proxy that translates OpenAI/Anthropic/Gemini wires and auto-fails over across free LLM tiers (OpenRouter :free, Groq, Cerebras, Gemini, Ollama) - plus a daily free models & credits directory."
readmeQualityOk: true
url: "https://github.com/AryanPatelx/free-model-aggregator"
homepage: "https://aryanpatelx.github.io/free-model-aggregator/"
language: "JavaScript"
languages: ["JavaScript", "TypeScript"]
languagePcts: [75, 25]
topics: ["nodejs", "ollama", "openrouter", "ai-tools", "anthropic-proxy", "claude-code", "cline", "cursor", "failover", "free-llm"]
stars: 2
forks: 36
openIssues: 3
closedIssues: 56
watchers: 0
contributors: 34
recentReleases: 4
createdAt: "2026-11-14T08:21:55Z"
lastCommitAt: "2026-12-26T13:58:16Z"
lastReleaseAt: "2026-12-24T18:41:11Z"
status: "newborn"
tags: ["needs_contributors", "hidden_gem", "fork_magnet"]
healthScore: 98
undervaluedScore: 92
maintainers: ["AryanPatelx", "AKSHAYKUMAR1505", "jinshanshan1237"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1457540595/ce98d31f-c11e-4c4a-bc98-9b5884bbbfdc"
discussionCount: 1
promoted: true
postedAt: "2026-12-24T12:45:15.280Z"
---

Browse free-tier models live, generate a zero-secret <code>fma.json</code>, and run one loopback proxy that auto-fails over across <strong>7 local &amp; free-tier providers</strong> for Cursor, Cline, OpenCode, and Claude Code.

---

## Why Use This?

- **One local endpoint** (`127.0.0.1:4141`) speaking **both OpenAI and Anthropic wires** — streaming SSE, tool calling, vision, and offline `POST /v1/messages/count_tokens` for Claude Code.
- **Automatic cooldown & failover** — when Provider 1 returns `429`/`5xx`, times out, or fails before the first committed SSE event, `fma serve` cools it down and retries on Provider 2. `--strategy fastest` routes using EWMA latency saved locally in `state.json`.
- **Zero dependencies, zero telemetry, zero secret leaks** — pure Node.js 24 ESM, `fma.json` rejects raw secrets (`keyEnv` only), and the [browser workbench](https://freemodelsapi.pages.dev/) runs strictly offline (`connect-src 'none'`).
