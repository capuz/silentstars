---
repo: "h0lang/h0"
name: "h0"
description: "A self-hosted native programming language for AI agents. Human readability is optional."
readmeQualityOk: true
url: "https://github.com/h0lang/h0"
homepage: "https://h0lang.com"
language: "Python"
languages: ["Python", "PowerShell"]
languagePcts: [62, 21]
topics: ["ai-agents", "compiler", "h0", "native", "programming-language", "self-hosting", "agent-skills", "claude-code-plugin", "code-generation", "llm"]
stars: 8
forks: 1
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 3
createdAt: "2026-11-20T14:55:46Z"
lastCommitAt: "2026-12-27T07:45:03Z"
lastReleaseAt: "2026-12-02T20:29:10Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 78
undervaluedScore: 50
maintainers: ["h0lang"]
openGraphImageUrl: "https://opengraph.githubassets.com/9edca736b2d792ef8eb97a534ac0e5dc229a3c6e4b487d950b4c2b38152be5f8/h0lang/h0"
discussionCount: 3
---

# Project H0 (Human Zero)

**The zero-dependency native programming language built for AI agents — not humans.**

## Process agent events

Build a [JSON Lines reader](https://github.com/h0lang/h0/blob/HEAD/SCANS.md) in native H0. It uses the standard JSON parser, UTF-8 validation and vectorized x64 byte scans.

## Edit a function and its callers

Open a [manifest of H0 files](https://github.com/h0lang/h0/blob/HEAD/PROJECT.md) to search, trace callers, edit several sections and append helpers together. Use MCP or local JSON Lines. Export a checked packet to a new directory.

See the [project measurements in Korean](https://github.com/h0lang/h0/blob/HEAD/AGENT-SCALE.md) for timings on the compiler's own 181-file baseline and a comparison of startup costs.

Run [`h0 graph`](https://github.com/h0lang/h0/blob/HEAD/GRAPH.md) to check a program and get its direct calls in one pass. Join them with `h0 index` to plan changes across a large source bundle.

The [optional group tools](https://github.com/h0lang/h0/blob/HEAD/MCP-COMPILER.md#edit-a-group-atomically) let an agent change a signature and its callers in one checked draft. Use `--batch-edits` with a local document to enable them.
