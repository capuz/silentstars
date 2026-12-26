---
repo: "AryanPatelx/free-model-aggregator"
name: "free-model-aggregator"
description: "Zero-dependency Node.js 24 loopback proxy that translates OpenAI/Anthropic/Gemini wires and auto-fails over across free LLM tiers (OpenRouter :free, Groq, Cerebras, Gemini, Ollama) - plus a daily free models & credits directory."
readmeQualityOk: true
url: "https://github.com/AryanPatelx/free-model-aggregator"
homepage: "https://aryanpatelx.github.io/free-model-aggregator/"
language: "JavaScript"
languages: ["JavaScript", "TypeScript"]
languagePcts: [73, 27]
topics: ["nodejs", "ollama", "openrouter", "ai-tools", "anthropic-proxy", "claude-code", "cline", "cursor", "failover", "free-llm"]
stars: 2
forks: 36
openIssues: 4
closedIssues: 55
watchers: 0
contributors: 34
recentReleases: 4
createdAt: "2026-11-14T08:21:55Z"
lastCommitAt: "2026-12-26T06:47:43Z"
lastReleaseAt: "2026-12-24T18:41:11Z"
status: "newborn"
tags: ["needs_contributors", "hidden_gem", "fork_magnet"]
healthScore: 98
undervaluedScore: 91
maintainers: ["AryanPatelx", "AKSHAYKUMAR1505", "k9ddo"]
openGraphImageUrl: "https://opengraph.githubassets.com/42ae24604b58bed7e55b04c37fa5d67b3269b14b84ab2682d976461820991998/AryanPatelx/free-model-aggregator"
discussionCount: 1
promoted: true
postedAt: "2026-12-24T12:45:15.280Z"
---

Browse free-tier models live, generate a zero-secret <code>fma.json</code>, and run one loopback proxy that auto-fails over across <strong>7 local &amp; free-tier providers</strong> for Cursor, Cline, OpenCode, and Claude Code.

---

## Why Use This?

- **One local endpoint** (`127.0.0.1:4141`) speaking **both OpenAI and Anthropic wires** — streaming SSE, tool calling, vision, and offline `POST /v1/messages/count_tokens` for Claude Code.
- **Automatic cooldown & failover** — when Provider 1 returns `429`/`5xx`/timeout or breaks mid-stream, `fma serve` cools it down and retries on Provider 2. `--strategy fastest` routes using EWMA latency saved locally in `state.json`.
- **Zero dependencies, zero telemetry, zero secret leaks** — pure Node.js 24 ESM, `fma.json` rejects raw secrets (`keyEnv` only), and the [browser workbench](https://aryanpatelx.github.io/free-model-aggregator/) runs strictly offline (`connect-src 'none'`).
