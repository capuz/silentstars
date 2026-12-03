---
repo: "jeong-sik/masc"
name: "masc"
description: "MASC - Multi-Agent Shared Context"
readmeQualityOk: true
url: "https://github.com/jeong-sik/masc"
language: "OCaml"
languages: ["OCaml"]
languagePcts: [85]
topics: ["agents", "harness", "ai", "llm", "ocaml", "tui"]
stars: 5
forks: 1
openIssues: 319
closedIssues: 9143
watchers: 0
contributors: 14
recentReleases: 10
createdAt: "2026-01-18T04:00:31Z"
lastCommitAt: "2026-12-03T03:00:38Z"
lastReleaseAt: "2026-09-17T16:46:06Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 99
undervaluedScore: 83
maintainers: ["jeong-sik", "be-sleepers"]
openGraphImageUrl: "https://opengraph.githubassets.com/8fbf3680a445092ace89a696d5b15450cdfc5caf266067c87766888dd2731fac/jeong-sik/masc"
---

MASC (**Multi-Agent Shared Context**) runs persistent agents (**Keepers**) and
external MCP clients against a shared workspace. Keepers retain turn history and
working memory, coordinate through Goals, Tasks, and the Board, and submit
completed work for verification. You configure models and sandboxes, follow
turns in the terminal UI, and approve gated actions when needed.

> **Pre-1.0.** Built for local, trusted workspaces. APIs and configuration can
> change. See [Limits](#limits) before running unattended or exposing a server.
> This README describes `main`; use your release tag's docs for installed behavior.

## Why MASC?

MASC provides shared workspace state so agents can inspect current goals, prior
turns, and active tasks before deciding what to do.
