---
repo: "The-40-Thieves/codecalc"
name: "codecalc"
description: "Universal code & logic calculator for AI models: 51 MCP tools across 31 languages. Rust-sandboxed execution with verdicts, sessions, artifacts, exact arithmetic, and verified translation/optimization. Works fully offline, connects only when you ask. No LLM, no gateway, no telemetry: the caller is the model. Apache-2.0."
readmeQualityOk: true
url: "https://github.com/The-40-Thieves/codecalc"
homepage: "https://the40thieves.dev/codecalc/"
language: "Python"
languages: ["Python"]
languagePcts: [92]
topics: ["ai-agents", "calculator", "code-execution", "mcp", "mcp-server", "model-context-protocol", "python", "rust", "sandbox", "symbolic-math"]
stars: 5
forks: 1
openIssues: 0
closedIssues: 91
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-08-07T16:42:50Z"
lastCommitAt: "2026-12-29T22:48:37Z"
lastReleaseAt: "2026-09-08T17:54:03Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 97
undervaluedScore: 63
maintainers: ["suavecito585"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1326932538/e54b1f70-49f4-457d-bb34-cb7fc8ae5ad0"
fundingLinks: ["GITHUB:https://github.com/The-40-Thieves", "GITHUB:https://github.com/suavecito585"]
---

# codecalc — universal code & logic calculator for AI models

[Project page](https://the40thieves.dev/codecalc/) · [Demo](https://the40thieves.dev/codecalc/#demo) · [Docs](https://docs.the40thieves.dev/codecalc) · [Install](https://the40thieves.dev/codecalc/#install) · [Releases](https://github.com/The-40-Thieves/codecalc/releases) · [Issues](https://github.com/The-40-Thieves/codecalc/issues)

**codecalc is an offline, self-hosted MCP server that gives an AI agent a
calculator, a code runner, and a logic checker — so it gets a *correct* answer
instead of a guessed one.** It runs code in **31 languages**, does exact
symbolic math, solves SMT/logic problems, and measures complexity, all exposed
as **51 MCP tools**.

**Fastest path:** `uvx 'codecalc[full]' setup --write` registers codecalc with your MCP client automatically. New to MCP, or want more detail first? See [QUICKSTART.md](https://github.com/The-40-Thieves/codecalc/blob/HEAD/QUICKSTART.md), or the Install section below.

Three things nobody else offers together cleanly:
