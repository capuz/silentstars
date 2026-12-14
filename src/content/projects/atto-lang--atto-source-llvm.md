---
repo: "atto-lang/atto-source.llvm"
name: "atto-source.llvm"
description: "LLVM-based AttoLang compiler and native runtime for high-performance and real-time systems."
readmeQualityOk: true
url: "https://github.com/atto-lang/atto-source.llvm"
language: "C++"
languages: ["C++"]
languagePcts: [49]
stars: 7
forks: 0
openIssues: 243
closedIssues: 4
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-11-06T20:09:41Z"
lastCommitAt: "2026-12-14T09:36:22Z"
status: "thriving"
tags: []
healthScore: 77
undervaluedScore: 37
maintainers: ["the1mills", "ORESoftware"]
openGraphImageUrl: "https://opengraph.githubassets.com/2fc855cc2d8f7203b0db46f2fb52160ff1841db09db4ec24a246fcccd686ea4e/atto-lang/atto-source.llvm"
---

> **AI agent instructions (organization-wide):** Before working on code, issues, or pull requests, read and follow the [organization `AGENTS.md`](https://github.com/atto-lang/.github/blob/main/AGENTS.md), including its **merge-first stealth-development policy**. Honor any repository-local `AGENTS.md`, explicit holds, and GitHub-enforced rules.

# atto-source.llvm

LLVM-based AttoLang compiler and native runtime for high-performance and real-time systems.

## Native backend design role

**Precision native engine — LLVM.** Motto: “Control every cycle.” LLVM is the precision-first backend: prioritize optimized native AOT, predictable costs and fine-grained developer control, including optional strict real-time profiles.

Expose explicit allocator/arena selection, memory and allocation budgets, layout/alignment, vectorization, CPU/NUMA placement, fixed-capacity mailboxes and scheduling controls in core/alloc/std-lib where supported. Keep portable defaults usable; stricter profiles should reject unsupported or unprovable constraints rather than silently relaxing them. Hard real-time is a target, not a blanket guarantee.
