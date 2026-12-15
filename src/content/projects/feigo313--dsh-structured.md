---
repo: "feigo313/dsh-structured"
name: "dsh-structured"
description: "Persona mode + structured output for DSH: identity header, three cards and signature rendered by the plugin while the model only submits a persona JSON envelope."
readmeQualityOk: true
url: "https://github.com/feigo313/dsh-structured"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [99]
topics: ["dsh-plugin", "deepseek-harness", "dsh", "persona", "structured-output"]
stars: 14
forks: 0
openIssues: 0
closedIssues: 5
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-10-21T13:33:08Z"
lastCommitAt: "2026-12-15T14:49:59Z"
lastReleaseAt: "2026-10-26T04:02:33Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 99
undervaluedScore: 54
maintainers: ["feigo313-atrix", "feigo313"]
openGraphImageUrl: "https://opengraph.githubassets.com/4bea5fece2a3b7a3191f19200e4483d03f7f7f3d348f517b5a35c91dd96948ba/feigo313/dsh-structured"
---

# dsh-structured

**English** | [中文](https://github.com/feigo313/dsh-structured/blob/HEAD/README.zh.md)

Makes every substantive DSH reply structured by default: **lead with the conclusion, then lay the content out as tables / lists / steps**; since 1.0 it adds a Persona layer on top: **the Persona header / three cards / closing are rendered by the plugin, and the model only supplies the content**. Toggled per session, enabled by default; the rules can be fully overridden with `style.md` (not injected while Persona is on).

It solves a measured problem: with only the prompt rules in section 7 of `~/.dsh/AGENTS.md`, only 21 of 56 replies that met the trigger condition were actually structured (37.5%), and adherence decayed further in long contexts. This plugin puts the same rule into a **system prompt section that is re-evaluated on every request**, and appends a lightweight reminder at the end, so it does not depend on the model remembering history.

Roadmap: Phase 1 (structured output) is complete; Phase 2 covers visual hotspot guidance and the card system, see [`docs/ROADMAP.md`](https://github.com/feigo313/dsh-structured/blob/HEAD/docs/ROADMAP.md).
