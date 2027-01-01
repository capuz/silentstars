---
repo: "AryanPatelx/free-model-aggregator"
name: "free-model-aggregator"
description: "Zero-dependency Node.js 24 loopback proxy that translates OpenAI/Anthropic/Gemini wires and auto-fails over across free LLM tiers (OpenRouter :free, Groq, Cerebras, Gemini, Ollama) - plus a daily free models & credits directory."
readmeQualityOk: true
url: "https://github.com/AryanPatelx/free-model-aggregator"
homepage: "https://aryanpatelx.github.io/free-model-aggregator/"
language: "JavaScript"
languages: ["JavaScript", "TypeScript"]
languagePcts: [76, 24]
topics: ["nodejs", "ollama", "openrouter", "ai-tools", "anthropic-proxy", "claude-code", "cline", "cursor", "failover", "free-llm"]
stars: 34
forks: 38
openIssues: 1
closedIssues: 58
watchers: 2
contributors: 34
recentReleases: 5
createdAt: "2026-11-14T08:21:55Z"
lastCommitAt: "2027-01-01T05:48:28Z"
lastReleaseAt: "2026-12-27T11:56:39Z"
status: "newborn"
tags: ["needs_contributors", "hidden_gem", "release_machine", "fork_magnet"]
healthScore: 98
undervaluedScore: 60
maintainers: ["AryanPatelx", "github-actions[bot]", "jinshanshan1237"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1457540595/fe91ffc8-904b-44c3-ad5b-fa294565914f"
discussionCount: 2
promoted: true
postedAt: "2026-12-24T12:45:15.280Z"
---

Browse free-tier models live, generate a zero-secret <code>fma.json</code>, and run one loopback proxy that auto-fails over across <strong>7 local &amp; free-tier providers</strong> for Cursor, Cline, OpenCode, and Claude Code.

---

## Why Use This?

- **One local endpoint** (`127.0.0.1:4141`) speaking **both OpenAI and Anthropic wires** — streaming SSE, tool calling, vision, and offline `POST /v1/messages/count_tokens` for Claude Code.
- **Automatic cooldown, circuit breaker & hedging** — when Provider 1 returns `429`/`5xx`, times out, or fails before the first committed SSE event, `fma serve` cools it down, trips half-open circuit recovery (`failureThreshold`), optionally hedges stalled streams (`hedgeAfterMs`), and routes via TTFT/latency EWMA (`--strategy fastest`).
- **Zero dependencies, zero telemetry, zero secret leaks** — pure Node.js 24 ESM, `fma.json` rejects raw secrets (`keyEnv` only), and the [browser workbench](https://freemodelsapi.pages.dev/) runs strictly offline (`connect-src 'none'`).
