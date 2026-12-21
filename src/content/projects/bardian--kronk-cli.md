---
repo: "BardiaN/kronk-cli"
name: "kronk-cli"
description: "Zero-dependency terminal coding agent for local LLMs served by Kronk. Streaming chat, tool calling with approval gating, MCP client, and automatic context compaction."
readmeQualityOk: true
url: "https://github.com/BardiaN/kronk-cli"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [100]
stars: 5
forks: 0
openIssues: 2
closedIssues: 55
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-08-20T14:41:48Z"
lastCommitAt: "2026-12-21T11:02:04Z"
lastReleaseAt: "2026-09-06T08:28:41Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 95
undervaluedScore: 55
maintainers: ["BardiaN", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/6f1c6dfd7ec222a6549865aa362f7ab1d08dfb59b8098c12ffbed7ff84a665e5/BardiaN/kronk-cli"
---

# kronk-cli

A Claude-Code-style terminal agent for local models served by
[Kronk](https://github.com/ardanlabs/kronk). Reads your files, runs your commands, writes code —
entirely on your machine. No network, no API key, no per-token cost.

```
› refactor the SSE parser in src/client.js to handle multi-line data fields

  ┄ thinking ┄
  The parser splits on newlines and only handles `data: ` prefixes…
  ┄─────────┄

  1 ⚙ read src/client.js
  ✓ 118 lines
  2 ⚙ write src/client.js
    + export async function* streamChat({ model, messages, tools, signal }) {
    …42 more lines
  approve write_file? [y/N] y
  ✓ 1 lines

  Done — the parser now buffers continuation lines before dispatching.
  2104→812 tok · 61.3 tok/s · ttft 240ms · 1980 cached
```

*A real session transcript, kept here to show the UI format. For numbers you can reproduce
yourself on your own hardware, see [Performance](#performance).*

**Zero dependencies.** It is `fetch` and `readline` against Kronk's OpenAI-compatible API.

**It talks to your Kronk server and nothing else** — enforced in CI by running the whole thing
inside a network namespace with only loopback. See [Verifying this build](#verifying-this-build).
