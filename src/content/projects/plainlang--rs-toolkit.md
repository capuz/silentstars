---
repo: "plainlang/rs-toolkit"
name: "rs-toolkit"
description: "regenerative software toolkit"
readmeQualityOk: true
url: "https://github.com/plainlang/rs-toolkit"
language: "JavaScript"
languages: ["JavaScript", "Python"]
languagePcts: [51, 24]
stars: 133
forks: 4
openIssues: 2
closedIssues: 0
watchers: 1
contributors: 15
recentReleases: 5
createdAt: "2026-04-09T07:50:43Z"
lastCommitAt: "2026-12-15T17:02:12Z"
lastReleaseAt: "2026-12-15T13:33:49Z"
status: "thriving"
tags: ["release_machine"]
healthScore: 75
undervaluedScore: 30
maintainers: ["hisenb3rg", "NejcS", "gorandodig"]
openGraphImageUrl: "https://opengraph.githubassets.com/be2fb62f300b0ccedcb0181731cc0aa3f2876088b5c5b99aea210825c5540362/plainlang/rs-toolkit"
---

# rs-toolkit

rs-toolkit (regenerative software toolkit) brings regenerative software to your AI coding agent.

In regenerative software the specs are the source of truth. The code is regenerated from them and never edited by hand. rs-toolkit gives your agent two core abilities:

- **Capture**: turn existing code into [***plain](https://plainlang.org) specs.
- **Regenerate**: turn the specs into working, tested code.

It also helps you write new specs and keep them healthy. It works with Claude Code, Codex, GitHub Copilot, ForgeCode, OpenCode and any agent that reads a standard skills directory.

## What rs-toolkit does

rs-toolkit is a set of skills that your agent runs. Start with the path that fits your project.

### Brownfield: make existing code regenerative

1. `capture` reads a part of your codebase (a component, a layer or the whole app) and writes the specs and test scenarios for it.
2. `regenerate` rebuilds the code from those specs. The goal is a drop-in replacement for the original.

From then on you change the specs and regenerate. The next two sections apply to a captured project too.
