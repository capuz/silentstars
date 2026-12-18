---
repo: "chrisalehman/bionic"
name: "bionic"
description: "Personal Claude Code bootstrap. One script, one run, fully configured environment."
readmeQualityOk: true
url: "https://github.com/chrisalehman/bionic"
language: "Shell"
languages: ["Shell"]
languagePcts: [99]
stars: 10
forks: 2
openIssues: 17
closedIssues: 100
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-03-14T18:37:07Z"
lastCommitAt: "2026-12-18T05:41:14Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "under_pressure"]
healthScore: 97
undervaluedScore: 61
maintainers: ["chrisalehman"]
openGraphImageUrl: "https://opengraph.githubassets.com/15e8151877771bb9a4f8a30f3228e01515f77e44cf153f75a19a7468523b6a71/chrisalehman/bionic"
---

# bionic

Bionic is a Claude Code plugin that brings one engineering lifecycle into every project you
open. It ships a governed SDLC skill, three technique skills, six subagent roles Claude hands
work to, and a small set of walls that refuse commands you would have regretted. It travels
with you rather than with a repository: install it once and the same discipline applies
wherever you open Claude Code.

The centerpiece is `canonical-sdlc`, a ten-step lifecycle where every run declares up front
how hard its evidence has to try to lie, and where no commit lands without evidence for the
step the work is on. Reach for bionic when you run multi-day changes through Claude Code,
dispatch parallel agents, and want the record afterwards to say what was proven rather than
what was claimed. Skip it if your work is mostly single-file edits: the lifecycle spends
interactive turns before it writes any code, and its walls will refuse commands you meant.

## Installation (30-second setup)

### 1. Get bionic

```bash
claude plugin marketplace add chrisalehman/bionic
claude plugin install bionic@bionic
```
