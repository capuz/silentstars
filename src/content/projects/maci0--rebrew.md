---
repo: "maci0/rebrew"
name: "rebrew"
description: "Compiler-in-the-loop decompilation workbench for binary-matching game reversing."
readmeQualityOk: true
url: "https://github.com/maci0/rebrew"
language: "Python"
languages: ["Python"]
languagePcts: [95]
topics: ["decompilation", "ghidra", "reverse-engineering", "binary-matching"]
stars: 20
forks: 3
openIssues: 0
closedIssues: 17
watchers: 2
contributors: 5
recentReleases: 0
createdAt: "2026-02-23T05:08:01Z"
lastCommitAt: "2026-12-25T03:38:47Z"
lastReleaseAt: "2026-09-26T01:55:58Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 99
undervaluedScore: 57
maintainers: ["maci0"]
openGraphImageUrl: "https://opengraph.githubassets.com/5a3be5579c625f0d0df2ed227bc1c270e327d78f8c6846ac81d75d8beb0520be/maci0/rebrew"
---

# `0x` Rebrew

Rebrew matches decompiled game functions by compiling C with the target's compiler and comparing each function against the original binary.

Use `rebrew` for function discovery, byte diffs, flag sweeps, genetic search,
library identification, progress, data layout checks, Ghidra, BinSync and
symbol exports. See the
[documentation index](https://github.com/maci0/rebrew/blob/main/docs/README.md).

[Watch the 10-second cartoon](https://github.com/maci0/rebrew/tree/main/promo#cartoon) · [Video with sound](https://github.com/maci0/rebrew/blob/main/promo/espresso-cartoon.mp4) · [Brand assets](https://github.com/maci0/rebrew/tree/main/assets)

## Quick Start

Install [uv](https://github.com/astral-sh/uv/releases/tag/0.14.0) (exactly
`0.14.0`; the floating latest installer drifts from the CI pin and fails
`warn-uv-version`) and use Python 3.15+. The standard local setup uses Linux
x86_64 with Docker. To use Podman, set `REBREW_CONTAINER_RUNTIME=podman` in
the environment that runs Rebrew. See
[toolchain support](https://github.com/maci0/rebrew/blob/main/docs/TOOLCHAIN.md).
