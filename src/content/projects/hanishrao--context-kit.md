---
repo: "hanishrao/context-kit"
name: "context-kit"
description: "Agent Setup Doctor: scan your repo, doctor your AGENTS.md/CLAUDE.md, generate a verified setup, keep it correct in CI"
readmeQualityOk: true
url: "https://github.com/hanishrao/context-kit"
homepage: "https://ck.collectiveai.tools"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [92]
topics: ["adr", "agent-skills", "ai", "ai-agents", "architecture", "copilot", "gemini", "workflows", "context-engineering", "developer-tools"]
stars: 15
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 1
createdAt: "2026-03-20T10:28:26Z"
lastCommitAt: "2026-12-25T10:53:39Z"
lastReleaseAt: "2026-12-23T13:29:00Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 90
undervaluedScore: 39
maintainers: ["hanishrao"]
openGraphImageUrl: "https://opengraph.githubassets.com/5f39e5d319b83ccd899534d33513d2af90b6f7165727ac59e26b9ee5fe832c8b/hanishrao/context-kit"
fundingLinks: ["KO_FI:https://ko-fi.com/hanish"]
discussionCount: 1
---

# context-kit — Agent Setup Doctor

> **Your `CLAUDE.md` says Next 14. Your `package.json` says Next 15. Your agent is writing last year's code.**

context-kit scans your real repo, doctors your existing agent context (`AGENTS.md` / `CLAUDE.md` / Cursor rules), shows you the exact fixes as a diff, generates a verified setup, proves the improvement, and keeps it correct in CI. For **Claude Code, Cursor, and Codex**.

**[Try it live →](https://ck.collectiveai.tools)** · **[Scan this repo itself →](https://ck.collectiveai.tools/?repo=hanishrao/context-kit)** — paste any public GitHub repo URL for a one-click scan. Runs in your browser; nothing is uploaded or stored.

```bash
npx @raohanish/contextkit doctor        # score your setup /100
npx @raohanish/contextkit doctor --fix  # preview exact edits (red/green diff)
```

## Why

Agent context files rot silently. Versions move, scripts get renamed, commands disappear — and your agent confidently follows instructions that stopped being true months ago. context-kit treats your manifest as ground truth and checks every claim in your context against it. Deterministically — no LLM guessing, no fake benchmarks.
