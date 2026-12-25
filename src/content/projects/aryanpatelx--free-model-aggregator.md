---
repo: "AryanPatelx/free-model-aggregator"
name: "free-model-aggregator"
description: "Translate chat requests offline, compare model capabilities and route text prompts through Ollama or OpenRouter with explicit fallback."
readmeQualityOk: true
url: "https://github.com/AryanPatelx/free-model-aggregator"
homepage: "https://aryanpatelx.github.io/free-model-aggregator/"
language: "JavaScript"
languages: ["JavaScript", "TypeScript"]
languagePcts: [72, 28]
topics: ["ai-agents", "makefun", "anthropic", "cli", "gemini", "good-first-issue", "llm", "nodejs", "openai", "typescript"]
stars: 2
forks: 29
openIssues: 9
closedIssues: 47
watchers: 0
contributors: 26
recentReleases: 4
createdAt: "2026-11-14T08:21:55Z"
lastCommitAt: "2026-12-25T10:58:50Z"
lastReleaseAt: "2026-12-24T18:41:11Z"
status: "newborn"
tags: ["needs_contributors", "hidden_gem", "fork_magnet"]
healthScore: 96
undervaluedScore: 90
maintainers: ["AryanPatelx", "AKSHAYKUMAR1505", "EwertonLealBR"]
openGraphImageUrl: "https://opengraph.githubassets.com/1302fb23c5d61225e8b150597da55d3c04a725ec7a99c490168b54361c829434/AryanPatelx/free-model-aggregator"
promoted: true
postedAt: "2026-12-24T12:45:15.280Z"
---

Browse free-tier models live, generate a zero-secret <code>fma.json</code>, and run one loopback proxy that auto-fails over across <strong>7 local &amp; free-tier providers</strong> for Cursor, Cline, OpenCode, and Claude Code.

---

## Why Use This?

- **One local endpoint** (`127.0.0.1:4141`) speaking **both OpenAI and Anthropic wires** — streaming SSE, tool calling, vision, and offline `POST /v1/messages/count_tokens` for Claude Code.
- **Automatic cooldown & failover** — when Provider 1 returns `429`/`5xx`/timeout or breaks mid-stream, `fma serve` cools it down and retries on Provider 2. `--strategy fastest` routes using EWMA latency saved locally in `state.json`.
- **Zero dependencies, zero telemetry, zero secret leaks** — pure Node.js 24 ESM, `fma.json` rejects raw secrets (`keyEnv` only), and the [browser workbench](https://aryanpatelx.github.io/free-model-aggregator/) runs strictly offline (`connect-src 'none'`).
