---
repo: "Quasynvo/Quasnooze"
name: "Quasnooze"
description: "Local-first personal AI voice assistant for web, Windows, Telegram, Discord, Slack & WhatsApp — Ollama + MCP tools, Fluid Motion audio visuals, permission-first. Node.js · zero runtime dependencies · MIT"
readmeQualityOk: true
url: "https://github.com/Quasynvo/Quasnooze"
homepage: "https://quasynvo.github.io/Quasnooze/"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [89]
topics: ["ai-agent", "ai-assistant", "discord-bot", "llm", "local-first", "mcp", "ollama", "self-hosted", "slack-bot", "telegram-bot"]
stars: 12
forks: 13
openIssues: 26
closedIssues: 83
watchers: 1
contributors: 12
recentReleases: 0
createdAt: "2026-10-29T19:48:55Z"
lastCommitAt: "2026-12-27T15:43:12Z"
status: "newborn"
tags: ["solo_builder", "needs_contributors", "hidden_gem", "fork_magnet"]
healthScore: 95
undervaluedScore: 63
maintainers: ["RANJITHROSAN17", "KaitoAoyoma", "PayalChaurasia"]
openGraphImageUrl: "https://opengraph.githubassets.com/57d61db5bd52ecf844e0ff50a9a6a23b3b1f450794296bac490c199757632601/Quasynvo/Quasnooze"
discussionCount: 0
---

A local-first personal AI assistant by <a href="https://github.com/Quasynvo">Quasynvo</a> — Ollama + MCP tools,<br>
  permission-first actions, verified results, and a voice interface you can watch think.

**Quasnooze** is a personal AI assistant that runs on **your own computer**. Ask a question, plan
your day, search your documents, set a reminder, or run tools — through the web panel, Windows
voice, terminal, Telegram, Discord, Slack, Matrix or WhatsApp. Reasoning comes from
[Ollama](https://ollama.com) locally; nothing needs a cloud account, and every network feature is
opt-in and separate.

It answers everyday intents on a deterministic fast path — *"what time is it"*, *"remind me to
call Priya in 15 minutes"* — in **4.3 ms p50 instead of a ≥700 ms model round-trip**, matches
**31/31 labelled intents** while wrongly acting on **0 of 28** look-alike phrasings, and when an
action claims success it reads the result back: **20/20 injected faults caught, 0 silent
wrong-successes** ([performance](#performance)). Everything above is re-measured by
`npm run bench:check`, so a stale number fails the build instead of sitting here looking measured.
