---
repo: "kritzerenkrieg/wagoya"
name: "wagoya"
description: "wagoya: WhatsApp Go Assistant. LLM-backed WhatsApp bot in Go with a global people-memory knowledge system, an editable persona, group mentions, web search, and Claude or OpenRouter models."
readmeQualityOk: true
url: "https://github.com/kritzerenkrieg/wagoya"
language: "Go"
languages: ["Go"]
languagePcts: [100]
topics: ["ai-assistant", "anthropic", "chatbot", "claude", "deepseek", "fts5", "go", "golang", "llm", "long-term-memory"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-11-05T09:37:08Z"
lastCommitAt: "2026-12-18T09:53:35Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 89
undervaluedScore: 43
maintainers: ["kritzerenkrieg"]
openGraphImageUrl: "https://opengraph.githubassets.com/6f131035db3aef9ac2b0bf1fec85d4979e81956e3ae4478f451f985c5e0cc6a6/kritzerenkrieg/wagoya"
---

# wagoya

**WhatsApp Go Assistant.** A WhatsApp number backed by an LLM, written in Go. DM it, or add it to group chats and @mention it. It has a persona of its own, a long-term memory of the people it talks to, and it can search the web.

It runs as a single static binary (no CGO, pure-Go SQLite) and links to WhatsApp as a companion device through [whatsmeow](https://github.com/tulir/whatsmeow).

## Highlights

### Knowledge system: global people memory

wagoya remembers people, not just conversations.
