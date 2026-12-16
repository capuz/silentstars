---
repo: "lou1sxluv2302/trust-the-exit-code"
name: "trust-the-exit-code"
description: "Claude Code plugin: an agent team and skills that push verification from agent judgment down to deterministic checks (lint, types, tests, CI, hooks)."
readmeQualityOk: true
url: "https://github.com/lou1sxluv2302/trust-the-exit-code"
language: "Python"
languages: ["Python"]
languagePcts: [99]
topics: ["claude-code", "claude-code-plugin", "ai-agents", "code-review", "guardrails", "automation", "lint", "security-audit"]
stars: 6
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-12-10T07:44:36Z"
lastCommitAt: "2026-12-16T08:42:54Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 46
maintainers: ["lou1sxluv2302"]
openGraphImageUrl: "https://opengraph.githubassets.com/d7825f6f755cdf9816003d080fe54f188c1a002b17bea84e3cb6909b85d12bfb/lou1sxluv2302/trust-the-exit-code"
---

# trust-the-exit-code

A Claude Code plugin with a reusable agent team and skills. It is built on one idea: **the more a rule moves from "the agent remembers it" to "a tool fails the build", the more reliable, cheaper and model-independent the result.** Lint, types, tests, CI and hooks do the checking; prose instructions are kept for the few judgment calls no tool can make.

Based on [pstack](https://github.com/cursor/plugins/tree/main/pstack) by Lauren Tan (MIT) and [mattpocock/skills](https://github.com/mattpocock/skills) by Matt Pocock (MIT). See [UPSTREAM.md](https://github.com/lou1sxluv2302/trust-the-exit-code/blob/HEAD/UPSTREAM.md) and [NOTICE](https://github.com/lou1sxluv2302/trust-the-exit-code/blob/HEAD/NOTICE).

## Install

```bash
# from GitHub: install once, every project on the machine sees the kit
claude plugin marketplace add lou1sxluv2302/trust-the-exit-code
claude plugin install kit@claude-agent-kit

# from a clone, if you want to change the kit
claude plugin marketplace add /path/to/trust-the-exit-code
claude plugin install kit@claude-agent-kit

# try it without installing
claude --plugin-dir /path/to/trust-the-exit-code/plugins/kit
```
