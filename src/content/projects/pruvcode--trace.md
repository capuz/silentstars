---
repo: "PruvCode/Trace"
name: "Trace"
description: "Persistent, local-first memory infrastructure for AI coding agents. Combines structural code intelligence, adaptive hybrid retrieval and evidence-backed engineering memory to reduce redundant context and unnecessary token consumption. Supports Claude Code, Codex, OpenCode and Antigravity."
readmeQualityOk: true
url: "https://github.com/PruvCode/Trace"
homepage: "https://tracememoryai.vercel.app/"
language: "Python"
languages: ["Python"]
languagePcts: [96]
topics: ["agent-memory", "antigravity", "claude-code", "code-search", "code-search-full-text-search-ai-agents", "codex", "coding-agents", "coding-agents-memory", "coding-agents-plugins", "developer-tools"]
stars: 15
forks: 4
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 3
recentReleases: 1
createdAt: "2026-09-12T06:52:55Z"
lastCommitAt: "2026-12-18T05:40:37Z"
lastReleaseAt: "2026-12-17T10:10:31Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 98
undervaluedScore: 56
maintainers: ["PruvCode", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/79a1dba8e93d88ff8265c5148c041aafe3713096be803d97cfba73a7bf1457d0/PruvCode/Trace"
---

Save project decisions, find code and pick up where another coding agent left off.
TRACE keeps each project's memory in a local SQLite database.

## Installation

**You'll need** Git, [uv](https://docs.astral.sh/uv/) and Python 3.11–3.13 with SQLite FTS5.
[Tested](https://github.com/PruvCode/Trace/actions/runs/50010662735) on macOS (Apple silicon and Intel), Linux (x64 and ARM64) and Windows x64.

### 1. Run in a trusted project

```sh
uvx --from trace-recall trace bootstrap
```

Bootstrap installs TRACE and configures detected **Codex, Claude Code, OpenCode and Antigravity** clients.
No API key or model download required.

- Append `--preview` to see changes first or `--agent codex` to select a client.
- Review permissions in your client and start a fresh session.
- **Use the printed path for `trace` below.** Bootstrap leaves PATH unchanged.

### 2. Check that memory works

```sh
trace doctor
trace record --type decision --message "Use three retry attempts."
trace context "retry attempts"
```

The last command should return your decision. In a new chat in the same project, ask “How many retries did we choose?”
