---
repo: "ZipengWu365/TOMC"
name: "TOMC"
description: "TOMC Memory: CPU context compression and task memory for Codex, Claude Code, Cursor, TRAE, WorkBuddy and other MCP clients."
readmeQualityOk: true
url: "https://github.com/ZipengWu365/TOMC"
homepage: "https://github.com/ZipengWu365/TOMC"
language: "Python"
languages: ["Python"]
languagePcts: [98]
topics: ["agent-memory", "claude-code", "codex", "context-compression", "llm", "long-context", "mcp", "python", "research-software", "token-optimization"]
stars: 264
forks: 27
openIssues: 2
closedIssues: 0
watchers: 27
contributors: 3
recentReleases: 6
createdAt: "2026-10-06T09:16:26Z"
lastCommitAt: "2026-11-30T19:33:03Z"
lastReleaseAt: "2026-11-04T01:26:06Z"
status: "newborn"
tags: ["release_machine"]
healthScore: 73
undervaluedScore: 25
maintainers: ["ZipengWu365", "github-actions[bot]", "cjjkawayi"]
openGraphImageUrl: "https://opengraph.githubassets.com/6641133ee0b36b62772a52266e9fc535924504c1c16e9aab71ea40090db5f403/ZipengWu365/TOMC"
---

I got tired of re-explaining my project to every new AI chat, and then getting the old version of a decision back.

**When a fact changes, only the latest version comes back.**

Say your project chat moved from Flask to Django, then FastAPI, then Litestar. TOMC Memory hands your assistant `framework = Litestar`, plus the line it came from.

**After installing, say to your assistant: "Try TOMC Memory".** In a terminal: `tomc try`.

- **Latest value, offline check (v0.3.0):** 144 questions per budget, each about a fact that changed 3 to 5 times. At the default budget the prepared context held the latest value every time (v0.2.1: 58%). At a 10% budget: 85% (v0.2.1: 51%). Synthetic notes and chats, no model call. We wrote these questions alongside the fixes, so treat them as our regression test, not an independent evaluation.
- **Smaller requests in Codex (0.1.0 preview, not re-run since):** 9 synthetic project chats of about 10K to 40K tokens, 5 questions each, `gpt-6.1-sol`. Keeping 40% of the history cut request input by 29.7% on average, and all 45 answers stayed right. One run per condition.
