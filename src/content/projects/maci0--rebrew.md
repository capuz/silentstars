---
repo: "maci0/rebrew"
name: "rebrew"
description: "Compiler-in-the-loop decompilation workbench for binary-matching game reversing."
readmeQualityOk: true
url: "https://github.com/maci0/rebrew"
language: "Python"
languages: ["Python"]
languagePcts: [98]
topics: ["decompilation", "ghidra", "reverse-engineering", "binary-matching"]
stars: 19
forks: 3
openIssues: 2
closedIssues: 7
watchers: 2
contributors: 4
recentReleases: 2
createdAt: "2026-02-23T05:08:01Z"
lastCommitAt: "2026-12-08T13:48:19Z"
lastReleaseAt: "2026-09-26T01:55:58Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 96
undervaluedScore: 57
maintainers: ["maci0"]
openGraphImageUrl: "https://opengraph.githubassets.com/d47dfd4d319566ca9446e734131787cb7f56f8318178c215035220f0cce8efa1/maci0/rebrew"
---

# `0x` Rebrew

Rebrew matches decompiled game functions by compiling C with the target's compiler and comparing each function against the original binary.

Use `rebrew` for function discovery, byte diffs, flag sweeps, genetic search,
library identification, progress, data layout checks, Ghidra, BinSync and
symbol exports. See the
[documentation index](https://github.com/maci0/rebrew/blob/main/docs/README.md).

## Quick Start

Install [uv](https://docs.astral.sh/uv/getting-started/installation/) and use
Python 3.15+. The standard local setup uses Linux x86_64 with Docker. To use
Podman, set `REBREW_CONTAINER_RUNTIME=podman` in the environment that runs Rebrew. See
[toolchain support](https://github.com/maci0/rebrew/blob/main/docs/TOOLCHAIN.md).
