---
repo: "AratKruglik/claude-sdlc"
name: "claude-sdlc"
description: "Claude Code SDLC marketplace and plugins for different tech stacks"
readmeQualityOk: true
url: "https://github.com/AratKruglik/claude-sdlc"
language: "Shell"
languages: ["Shell", "TypeScript"]
languagePcts: [80, 20]
stars: 94
forks: 13
openIssues: 1
closedIssues: 2
watchers: 2
contributors: 3
recentReleases: 0
createdAt: "2026-04-23T12:56:50Z"
lastCommitAt: "2026-12-22T08:53:50Z"
lastReleaseAt: "2026-06-14T08:25:38Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 92
undervaluedScore: 34
maintainers: ["AratKruglik"]
openGraphImageUrl: "https://opengraph.githubassets.com/d45d0bca3759af205c543382badc29b9d2b7af14ed1756deb851ef8c877a31aa/AratKruglik/claude-sdlc"
discussionCount: 0
---

One orchestrator runs BA → Plan → Tests → Code → QA ∥ Security → Docs → Checks on Claude Code,<br>
  with an approval gate before any code is written, failing acceptance tests before the code,<br>
  deny rules for what cannot be undone, checks a run cannot skip, and the right model for each phase.

Multi-stack AI-assisted SDLC pipelines built on the **Stack Provider Pattern**: a single core orchestrator runs the pipeline, framework plugins register themselves via declarative `stack.md` profiles. No core overrides, no slot registries, no copy-paste between stacks.

**v3.0.2** — 38 marketplace entries: 35 local (1 core + 9 shared libs + 7 JS/TS stacks + 4 PHP/Laravel/Symfony stacks + 2 Laravel for Rust/Go stacks + 4 JVM/.NET stacks + 4 Python stacks + 2 Dart/Flutter stacks + 2 Swift/Apple stacks) plus 3 optional external.
