---
repo: "AeonDave/pi-persona"
name: "pi-persona"
description: "Supervised multi-agent orchestration for Pi"
readmeQualityOk: true
url: "https://github.com/AeonDave/pi-persona"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [97]
topics: ["pi", "plugin", "subagents", "supervised"]
stars: 22
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 4
recentReleases: 10
createdAt: "2026-06-25T20:51:20Z"
lastCommitAt: "2026-12-17T22:54:56Z"
lastReleaseAt: "2026-12-04T18:32:29Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 90
undervaluedScore: 43
maintainers: ["AeonDave", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/99b87b9de249f477f1a864648057e1779d8b8413520e3e875dc3917fc8b7cec1/AeonDave/pi-persona"
---

# pi-persona

**Work directly in Pi or bring in a second pair of eyes.** Give a worker a bounded task,
watch its tool calls and steer it with **F9**. When a fix comes back, check which patch the
tests actually covered. Persona works without a memory service or a separate dashboard.

[Quick start](#quick-start) · [Features](#features) · [Handoff](#handoff) · [Benchmarks](#quality-and-benchmarks) · [Demos](#see-it-work) · [Docs](#documentation)

## Quick start

Use **Pi 1.10.0** with a configured model provider. The published
[2.0.0 release](https://github.com/AeonDave/pi-persona/releases/tag/v2.0.0) requires Node.js ≥ 22.19.
This [development checkout](#develop) requires **Node.js ≥ 26** and adds [`/handoff`](#handoff).

```sh
pi install npm:@aeondave/pi-persona
```

Start Pi in your project. Install the bundled personas and workers, then select Dev:

```text
/persona seed
/persona dev
```

For a small fix, ask Dev to reproduce the bug, fix it and rerun the failing test. For a
second opinion on uncommitted changes, try:

> Give one worker the diff and another the tests. Which regressions could ship unnoticed?
> Cite files and lines. Don’t edit anything.
