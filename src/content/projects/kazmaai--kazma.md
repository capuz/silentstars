---
repo: "KazmaAI/kazma"
name: "kazma"
description: "Open-source, self-hosted AI agent that remembers you & asks before it acts. English & Arabic as equals. Any model. Web, WhatsApp, Telegram, Discord & Slack."
readmeQualityOk: true
url: "https://github.com/KazmaAI/kazma"
homepage: "https://kazma.ai/"
language: "Python"
languages: ["Python"]
languagePcts: [91]
topics: ["ai-agent", "ai-agents", "arabic", "arabic-ai", "arabic-nlp", "langgraph", "rag", "swarm", "swarm-intelligence", "hitl"]
stars: 11
forks: 3
openIssues: 0
closedIssues: 42
watchers: 1
contributors: 7
recentReleases: 7
createdAt: "2026-06-20T21:09:02Z"
lastCommitAt: "2026-12-29T09:54:33Z"
lastReleaseAt: "2026-12-19T15:39:25Z"
status: "thriving"
tags: ["hidden_gem", "release_machine"]
healthScore: 98
undervaluedScore: 65
maintainers: ["Copilot", "Mubder"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1275555421/831c44cc-e2e5-4160-a370-ed255cd3886c"
discussionCount: 0
---

# Kazma

  
  **Open-source, self-hosted AI agent that remembers you & asks before it acts. English & Arabic as equals. Any model. Web, WhatsApp, Telegram, Discord & Slack.**

  Research, write and code. Run your mail and calendar, and draft, schedule and
  post on X. In English, Arabic, or both at once. Use any model, even a local
  one; your chats and memory stay in your install, and when something fails,
  Kazma says so instead of inventing an answer.

| Codebase | Test suite | History | Talk to it from |
|---|---|---|---|
| **~1502K LOC** (1186K Python code + 67K JS) | **51,981 tests** (2,865 test files) | **9,129+ commits** across 6 packages | Web · TUI · CLI · WhatsApp · Telegram · Discord · Slack |

---

## Quick start

**You need:** Git and one model (the setup script installs Python 3.11 to 3.14 through uv when there is none):
an API key from a provider (OpenAI, Anthropic, Google, DeepSeek, OpenRouter and
[others](https://kazma.ai/docs/configuration/)) or a model running locally in
Ollama or LM Studio.

### 1. Setup script (recommended)

**Linux, macOS or WSL**

```bash
git clone https://github.com/KazmaAI/kazma.git
cd kazma
./setup.sh
```
