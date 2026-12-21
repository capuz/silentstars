---
repo: "KovantAI/fermut"
name: "fermut"
description: "mutation testing for the agentic coding era"
readmeQualityOk: true
url: "https://github.com/KovantAI/fermut"
homepage: "https://fermut.readthedocs.io/en/stable/"
language: "Rust"
languages: ["Rust"]
languagePcts: [88]
stars: 5
forks: 0
openIssues: 1
closedIssues: 10
watchers: 0
contributors: 2
recentReleases: 8
createdAt: "2026-06-25T20:03:37Z"
lastCommitAt: "2026-12-21T10:58:54Z"
lastReleaseAt: "2026-12-02T21:34:40Z"
status: "thriving"
tags: ["release_machine"]
healthScore: 97
undervaluedScore: 66
maintainers: ["drorasaf4b", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/10093d1f68ac5bbbed148737e9b8ad52fce30a9e27bf0c96ae869d4abee17c66/KovantAI/fermut"
---

# fermut

**Agent-first mutation testing for Python** — Rust-fast, `ty`-aware.

_Line coverage tells you which lines run. fermut tells you which lines your tests actually **check**._

```text
$ fermut run src/ --tests tests/

SURVIVED  src/auth.py:42@1187 [boundary-shift] `>=` → `>`
TIMEOUT   src/slow.py:88@2306 [arith-op-swap] `*` → `/`

152 mutants — killed: 140, survived: 8, timeout: 1, skipped: 3 (coverage 3), equivalent: 0, errored: 0  | score: 94.6%
```

Each `SURVIVED` line is a real gap: a change to your source that your tests
didn't notice. fermut makes thousands of these small edits (`<=` → `<`,
`+` → `-`), re-runs your suite against each, and reports the ones that
slipped through. In short — it answers **"are my tests any good?"**
