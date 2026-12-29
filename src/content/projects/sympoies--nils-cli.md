---
repo: "sympoies/nils-cli"
name: "nils-cli"
description: "A Rust workspace of focused CLI binaries for Git operations, API test orchestration, and workflow automation, unified by shared cross-crate helpers."
readmeQualityOk: true
url: "https://github.com/sympoies/nils-cli"
language: "Rust"
languages: ["Rust"]
languagePcts: [96]
stars: 6
forks: 3
openIssues: 291
closedIssues: 1661
watchers: 0
contributors: 10
recentReleases: 0
createdAt: "2026-01-29T16:05:11Z"
lastCommitAt: "2026-12-29T12:29:44Z"
lastReleaseAt: "2026-02-04T14:17:53Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 97
undervaluedScore: 78
maintainers: ["incognitodan61", "coopiibalala", "coloursdonovan25"]
openGraphImageUrl: "https://opengraph.githubassets.com/39cef3425da1e24c4acd27dadba6780e5299928816badf34281c01c46922aa09/sympoies/nils-cli"
---

# nils-cli

A Rust workspace of focused CLI binaries for API testing, Git operations, agent workflow evidence, provider automation, planning, and
desktop/media utilities. Shared crates keep JSON contracts, terminal UX, and cross-CLI behavior consistent.

## Automation-first contract

Interactive human use remains supported, while agents and system automation are
first-class consumers. Automation-facing commands publish versioned JSON
envelopes, stable machine error codes, deterministic exit status, and bounded,
privacy-safe diagnostics. Recoverable failures expose retryability and the next
action structurally; callers never parse prose to choose recovery behavior.

## CLI surface map

Start here when choosing a binary. The source of truth for the current installable binary list is:

```bash
bash scripts/workspace-bins.sh
```

Completion obligations for those binaries are tracked in
[docs/specs/completion-coverage-matrix-v1.md](https://github.com/sympoies/nils-cli/blob/HEAD/docs/specs/completion-coverage-matrix-v1.md).
