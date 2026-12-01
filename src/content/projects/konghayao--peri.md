---
repo: "KonghaYao/peri"
name: "peri"
description: "Lightweight Rust Agent support 16k+ Messages in ONE session only use ~80MB RAM, Multitask, Dynamic Workflow, Goal, Artifacts, Free Web Search,  full feature and better support!"
readmeQualityOk: true
url: "https://github.com/KonghaYao/peri"
homepage: "https://docs.peri-code.dev/"
language: "Rust"
languages: ["Rust"]
languagePcts: [91]
topics: ["acp", "claude-code", "coding-agent", "deepseek", "glm", "mcp", "rust", "streaming-markdown", "tui"]
stars: 274
forks: 44
openIssues: 14
closedIssues: 164
watchers: 4
contributors: 11
recentReleases: 0
createdAt: "2026-03-20T01:57:08Z"
lastCommitAt: "2026-12-01T09:08:52Z"
lastReleaseAt: "2026-05-04T10:26:10Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 98
undervaluedScore: 33
maintainers: ["KonghaYao", "Maxwelltoo"]
openGraphImageUrl: "https://opengraph.githubassets.com/95e4797d0f05ba6fb2bd3e67d47ea0075cb5dc514ace7c275839e6a303154c98/KonghaYao/peri"
---

# Peri Code

### All Coding for you.

A native Rust coding agent for macOS, Linux, and Windows.<br>
Bring an Anthropic or OpenAI-compatible endpoint.

[**Get started ↓**](#get-started) · [User guide (简体中文)](https://konghayao.github.io/peri-cool/) · [Releases](https://github.com/KonghaYao/peri/releases)

---

**AGENTS, WORKING TOGETHER**

Plan delivery. Coordinate agents. Delegate tasks.

**The essentials, included.**

Streaming Markdown · Compaction · Langfuse<br>
Skills & hooks · Plugins · Model profiles<br>
Rewind · Fork · Resume<br>
**Terminal · Headless · ACP**

## Get started

The installers download published `agent-v*` release binaries, not builds of the current branch. Set `PERI_INSTALL_VERSION` to a full tag from [Releases](https://github.com/KonghaYao/peri/releases) to install that version. The scripts verify the release archive against its published SHA-256 checksum.

**macOS / Linux**

```bash
curl -fsSL https://raw.githubusercontent.com/konghayao/peri/main/scripts/install.sh | bash
```

If direct GitHub downloads fail, this optional mirror supplies both the download and release API endpoints (中国大陆用户可选)：
