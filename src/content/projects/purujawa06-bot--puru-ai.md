---
repo: "purujawa06-bot/PURU-AI"
name: "PURU-AI"
description: "Lightweight, high-performance AI assistant for Telegram built in Go — self-hosted workspace operator with local tools, skills & smart memory."
readmeQualityOk: true
url: "https://github.com/purujawa06-bot/PURU-AI"
homepage: "https://www.npmjs.com/package/@rikipurpur/puru-ai"
language: "Go"
languages: ["Go"]
languagePcts: [99]
topics: ["ai-agent", "ai-assistant", "automation", "chatbot", "cli", "devops", "docker", "go", "golang", "lightweight"]
stars: 8
forks: 4
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 9
createdAt: "2026-07-11T14:35:56Z"
lastCommitAt: "2026-12-21T14:40:50Z"
lastReleaseAt: "2026-09-28T09:52:56Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 89
undervaluedScore: 64
maintainers: []
openGraphImageUrl: "https://repository-images.githubusercontent.com/1297516905/8d89c0e2-9744-46af-b9da-8c5ccd26018e"
---

# PURU-AI

**PURU-AI** is a lightweight, high-performance AI assistant for Telegram, engineered in Go. It bridges OpenAI-compatible and Gemini models with a local execution engine and workspace memory.

[English](#english) | [Bahasa Indonesia](#bahasa-indonesia)

---

## English

### Highlights

- **Fast & lightweight** — Single Go binary, small footprint.
- **Local tools** — File operations, shell execution, web fetch/search, scheduled jobs.
- **Context management** — Long-term memory in `memory/MEMORY.md`, automatic compaction summaries in `memory/context/`; summaries are injected as conversation checkpoint messages (not system prompt).
- **LLM goal loop** — Detects user goals with an LLM classifier, judges completion after each turn, and continues until done/paused/blocked.
- **Bilingual UI** — Bot command/menu messages in English (`lang: "en"`) or Indonesian (`lang: "id"`).
- **Skills** — `skills/*/SKILL.md` catalog loaded on demand via `read_file`.
- **Security controls** — Workspace restriction, allowed Telegram users, exec memory cap. An empty `telegram_allowed_users` lets anyone use the bot; set your Telegram user ID to restrict access.
