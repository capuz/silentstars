---
repo: "ctxpipe-ai/ctxpipe"
name: "ctxpipe"
description: "Git-backed knowledge management for coding agents. Your code, tickets, docs and incidents become Markdown in one repo you own, refreshed on every push and served to Claude Code, Cursor, Codex or any MCP client as cited sources."
readmeQualityOk: true
url: "https://github.com/ctxpipe-ai/ctxpipe"
homepage: "https://ctxpipe.ai"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [86]
topics: ["agentic-coding", "ai-agents", "context-engineering", "ai-infrastructure", "software-factory"]
stars: 28
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 5
recentReleases: 0
createdAt: "2026-02-12T10:10:55Z"
lastCommitAt: "2026-12-01T09:11:09Z"
lastReleaseAt: "2026-07-30T03:17:21Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 89
undervaluedScore: 49
maintainers: ["ctxpipe-factory[bot]", "TomMkV"]
openGraphImageUrl: "https://opengraph.githubassets.com/bd9820eed6ee7587ce3e9a274f1d08b7f75cff75cccff79995445ef00b4a1a02/ctxpipe-ai/ctxpipe"
---

·
  ·
  ·
  ·

# ctxpipe

**Context management for software factories.** Open source, MIT licensed.

Your agents can reach everything, but they cannot tell what is true. ctxpipe
turns your code, tickets, docs, and incidents into one organized, current git
repository of Markdown that you can inspect. Background jobs keep it current,
and every coding agent reads it over MCP. Self-host the open-source core, or use
the hosted version ([early access](https://ctxpipe.ai/early-access)).

## The problem

Every repository, ticket, doc, incident, and Slack thread is one MCP call away.
Thus agents read too much, trust the wrong parts, and you cannot see why. More
context has not made the fleet better. It has made the fleet noisier.

- **Too much.** The context window fills with reading, not work.
- **Too noisy.** Stale runbooks, duplicate docs, and decisions that contradict
  each other all look equally true to an agent.
- **Unorganized.** Knowledge is spread across tools and many repositories.
  Nothing links a decision to the code that it governs.
- **Opaque.** When an agent makes a mistake, you cannot see what it read or why
  it believed it.
