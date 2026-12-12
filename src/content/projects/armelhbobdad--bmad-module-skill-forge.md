---
repo: "armelhbobdad/bmad-module-skill-forge"
name: "bmad-module-skill-forge"
description: "A standalone BMAD module that transforms code repositories, documentation websites, and developer discourse into agentskills.io-compliant, version-pinned, provenance-backed agent skills."
readmeQualityOk: true
url: "https://github.com/armelhbobdad/bmad-module-skill-forge"
homepage: "https://armelhbobdad.github.io/bmad-module-skill-forge/"
language: "Python"
languages: ["Python"]
languagePcts: [93]
topics: ["agent-skills", "bmad", "bmad-method", "qmd", "bmad-module", "agentskills", "ast-grep", "code-analysis", "provenance", "skill-forge"]
stars: 103
forks: 10
openIssues: 2
closedIssues: 624
watchers: 0
contributors: 4
recentReleases: 0
createdAt: "2026-02-13T15:53:05Z"
lastCommitAt: "2026-12-12T17:49:39Z"
lastReleaseAt: "2026-05-20T16:15:22Z"
status: "thriving"
tags: ["solo_builder", "funded"]
healthScore: 100
undervaluedScore: 43
maintainers: ["armelhbobdad", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/d8411f3a4ad7886184e7c5642d4cbb1ccbb6a93b66df7b795cd4a6a99f201631/armelhbobdad/bmad-module-skill-forge"
fundingLinks: ["BUY_ME_A_COFFEE:https://buymeacoffee.com/armelhbobdad"]
---

# Skill Forge (SKF)

**Turn code and docs into instructions AI agents can actually follow.**

_Skill Forge analyzes your code repositories, documentation, and developer discourse to build verified instruction files for AI agents. Every instruction links back to its upstream: a specific `file:line` at a pinned commit when source is available, or a documentation URL when it isn't._

**If SKF fixes your agent's API guesses, give it a ⭐. It helps others find this tool.**
**If it saved you an afternoon, [grab me a coffee ☕](https://buymeacoffee.com/armelhbobdad). It helps me keep forging.**

---

## The Problem

You ask an AI agent to use a library. It invents function names that don't exist. It guesses parameter types. You paste documentation into the context, and it still gets details wrong. You write instructions by hand, and they go stale the moment the code changes.

This isn't an edge case. It's the default experience.

For the full story behind SKF, read [_Hallucination has a line number_](https://medium.com/@armelhbobdad/hallucination-has-a-line-number-32209b4688de) on Medium.

## Before vs After

**Without SKF**, your agent guesses:
