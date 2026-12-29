---
repo: "wandercom/chiron"
name: "chiron"
description: "A portable, target-agnostic software-factory core: content-addressed evidence with segregation-of-duties, a data-only target boundary, invariant-kernel + FE<->BE contract analyzers, and a fail-closed generic-core purity guard."
readmeQualityOk: true
url: "https://github.com/wandercom/chiron"
language: "Python"
languages: ["Python"]
languagePcts: [92]
stars: 6
forks: 10
openIssues: 10
closedIssues: 6
watchers: 1
contributors: 13
recentReleases: 2
createdAt: "2026-07-08T00:36:50Z"
lastCommitAt: "2026-12-29T22:51:53Z"
lastReleaseAt: "2026-10-04T18:44:52Z"
status: "thriving"
tags: ["hidden_gem", "fork_magnet"]
healthScore: 85
undervaluedScore: 64
maintainers: ["jmc-wander", "claude[bot]", "claude"]
openGraphImageUrl: "https://opengraph.githubassets.com/23605ab681a7f0731e3b85b035345dce805aec9115635ea25117aacc63dd3aa0/wandercom/chiron"
---

# Software Factory

Factory coordinates an ordinary repository task with a Validator, a resident strategic Orchestrator, and independent Coder and Tester conversations. Start with `factory run NAME TASK --repo /path/to/repository`. No catalog, approved-model list, signatures or human ratification are required.

The current workflow is [docs/SOFTWARE-FACTORY.md](https://github.com/wandercom/chiron/blob/HEAD/docs/SOFTWARE-FACTORY.md).
For a new operator, see the [first-draft setup and qualification guide](https://github.com/wandercom/chiron/blob/HEAD/docs/FIRST-DRAFT.md).

## Install

**On a Wander machine, use tooling-devshell.** Run `wander-tooling sync`; the devshell
ships Factory and keeps it updated. Your next devshell load moves an existing install
(including one from the installer link below) over to it, backing up every file it
replaces as `<name>.factory-backup-<hash>`. To keep working from your own checkout
(for example while developing Factory), create `~/.factory/keep-standalone` before
that load. Details: [tooling-devshell factory/README.md](https://github.com/wandercom/tooling-devshell/blob/dev/factory/README.md).
