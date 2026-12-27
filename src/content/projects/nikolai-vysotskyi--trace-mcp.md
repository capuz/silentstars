---
repo: "nikolai-vysotskyi/trace-mcp"
name: "trace-mcp"
description: "Build pages and make focused edits with one model call and a verified patch. Use your Claude Code or Codex login. Framework-aware code graph over MCP."
readmeQualityOk: true
url: "https://github.com/nikolai-vysotskyi/trace-mcp"
homepage: "https://trace-mcp.com"
language: "TypeScript"
languages: ["TypeScript", "Rust"]
languagePcts: [68, 27]
topics: ["ai-agents", "claude-code", "code-intelligence", "developer-tools", "mcp", "mcp-server", "claude", "claude-ai", "claude-code-plugin", "claude-code-skill"]
stars: 219
forks: 3
openIssues: 0
closedIssues: 84
watchers: 2
contributors: 8
recentReleases: 0
createdAt: "2026-04-03T09:54:03Z"
lastCommitAt: "2026-12-27T16:45:51Z"
lastReleaseAt: "2026-04-05T01:03:05Z"
status: "thriving"
tags: ["solo_builder", "funded"]
healthScore: 100
undervaluedScore: 35
maintainers: ["nikolai-vysotskyi"]
openGraphImageUrl: "https://opengraph.githubassets.com/f4842da70f2c6a829bb555bdf453f23bea660a0d5e565d223e795f8bfe7d2bec/nikolai-vysotskyi/trace-mcp"
fundingLinks: ["KO_FI:https://ko-fi.com/vysotskyi"]
---

## Build a page with `trace-mcp oneshot`

Go from a brief to a polished page in one model call on the first attempt. trace-mcp checks the patch in an isolated copy before applying it. Version 4.1.0 guides the model on layout, typography, color and responsive details. Use your existing Claude Code or Codex CLI login.

```bash
trace add
trace-mcp oneshot --via claude --task "Build a landing page for a neighborhood bakery"
```

Use `--via codex` to run through Codex. [Install and runner options](https://trace-mcp.com/configuration.html#headless-one-shot-runner-trace-oneshot).

On the same Nokia 3310 task, Sonnet went from **422k to 21k total tokens** and **$0.4288 to $0.2009**. [Play the stock agent result](https://trace-mcp.com/demos/nokia/sonnet-without-trace-mcp/) · [Play the one-shot result](https://trace-mcp.com/demos/nokia/sonnet-with-trace-mcp/).

Each cell shows **without trace-mcp → with `oneshot` 4.1.0**. Generation includes reasoning and prefill includes cached input.
