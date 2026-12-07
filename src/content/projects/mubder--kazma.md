---
repo: "Mubder/kazma"
name: "kazma"
description: "Open-source, self-hosted AI agent that remembers you & asks before it acts. English & Arabic as equals. Any model. Web, WhatsApp, Telegram, Discord & Slack."
readmeQualityOk: true
url: "https://github.com/Mubder/kazma"
homepage: "https://kazma.ai/"
language: "Python"
languages: ["Python"]
languagePcts: [91]
topics: ["ai-agent", "ai-agents", "arabic", "arabic-ai", "arabic-nlp", "langgraph", "rag", "swarm", "swarm-intelligence", "hitl"]
stars: 11
forks: 2
openIssues: 0
closedIssues: 41
watchers: 0
contributors: 5
recentReleases: 5
createdAt: "2026-06-20T21:09:02Z"
lastCommitAt: "2026-12-07T14:03:21Z"
lastReleaseAt: "2026-12-04T21:56:59Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 98
undervaluedScore: 63
maintainers: ["Copilot"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1275555421/af5ee703-2abe-49fa-b2d3-71fd4684cc58"
---

# Kazma

  
  **Open-source, self-hosted AI agent that remembers you & asks before it acts. English & Arabic as equals. Any model. Web, WhatsApp, Telegram, Discord & Slack.**

  Research, write and code. Run your mail and calendar, and draft, schedule and
  post on X. In English, Arabic, or both at once. Use any model, even a local
  one; your chats and memory stay in your install, and when something fails,
  Kazma says so instead of inventing an answer.

| Codebase | Test suite | History | Talk to it from |
|---|---|---|---|
| **~1242K LOC** (979K Python code + 57K JS) | **38,929 tests** (2,287 test files) | **6,663+ commits** across 6 packages | Web · TUI · CLI · WhatsApp · Telegram · Discord · Slack |

---

## Quick start

**You need:** Git and one model (the setup script installs Python 3.11 to 3.14 through uv when there is none):
an API key from a provider (OpenAI, Anthropic, Google, DeepSeek, OpenRouter and
[others](https://kazma.ai/docs/configuration/)) or a model running locally in
Ollama or LM Studio.

### 1. Setup script (recommended)

**Linux, macOS or WSL**

```bash
git clone https://github.com/Mubder/kazma.git
cd kazma
./setup.sh
```
