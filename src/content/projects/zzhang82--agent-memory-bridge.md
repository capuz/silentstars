---
repo: "zzhang82/Agent-Memory-Bridge"
name: "Agent-Memory-Bridge"
description: "You make the decisions. Your coding agents keep the record: an ADR log that they write, check and keep current, over MCP."
readmeQualityOk: true
url: "https://github.com/zzhang82/Agent-Memory-Bridge"
homepage: "https://frankzhang.ca/amb"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["agent-memory", "ai-agents", "codex", "coding-agents", "local-first", "mcp", "model-context-protocol", "sqlite", "mcp-server", "persistent-memory"]
stars: 7
forks: 1
openIssues: 0
closedIssues: 60
watchers: 0
contributors: 5
recentReleases: 0
createdAt: "2026-04-05T23:32:04Z"
lastCommitAt: "2026-12-29T17:05:20Z"
lastReleaseAt: "2026-04-08T03:47:43Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 98
undervaluedScore: 69
maintainers: ["zzhang82", "claude", "jxballack333"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1202350043/e419dce6-910e-46b5-8c02-d0d73e1ae076"
discussionCount: 1
---

AMB is an architecture decision record (ADR) log that coding agents write, check and keep current.<br />
  Say a decision once, and Claude Code, Cursor and Codex all read the same record. Saving needs no confirmation; if a new decision conflicts with a saved one, the agent asks you.

An [architecture decision record](https://cognitect.com/blog/2011/11/15/documenting-architecture-decisions) (ADR) says what was decided, why, and what it replaced. The hard part is keeping it up to date. With AMB, your agent writes the record when you state a decision, reads it before it works, and retires the old version when you change your mind.

## Install

You need [uv](https://docs.astral.sh/uv/) and no account. In Claude Code, run:

```text
/plugin marketplace add zzhang82/Agent-Memory-Bridge
/plugin install amb@agent-memory-bridge
```

In Cursor, run these in your project folder, then reload the client. For Codex or VS Code, use `codex` or `vscode` instead of `cursor`. In Codex, approve the new hooks with `/hooks` before you start.

```bash
uvx agent-memory-bridge connect cursor --yes            # adds the server
uvx agent-memory-bridge triggers install cursor --yes   # adds the reminders
```
