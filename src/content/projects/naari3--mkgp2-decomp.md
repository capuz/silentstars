---
repo: "naari3/mkgp2-decomp"
name: "mkgp2-decomp"
description: "Matching decompilation of Mario Kart Arcade GP2 (GNLJ82) main.dol. PPC code only — no game assets."
readmeQualityOk: true
url: "https://github.com/naari3/mkgp2-decomp"
language: "C"
languages: ["C", "C++"]
languagePcts: [64, 26]
stars: 6
forks: 0
openIssues: 2
closedIssues: 9861
watchers: 0
contributors: 4
recentReleases: 0
createdAt: "2026-05-17T02:39:01Z"
lastCommitAt: "2026-12-18T05:44:07Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 99
undervaluedScore: 58
maintainers: ["claude"]
openGraphImageUrl: "https://opengraph.githubassets.com/f97d3ab3c46452ba81a3850505f4dbeea7021c59dcbcda92fffd2f54eb8241d0/naari3/mkgp2-decomp"
---

# mkgp2-decomp

Matching decompilation of **Mario Kart Arcade GP2** (Triforce, JP) — `main.dol` only.

Game ID: `GNLJ82` — Namco Bandai / Nintendo, 2007.

## Progress

- Dashboard (GitHub Pages, generated each CI run on `main`):
  <https://naari3.github.io/mkgp2-decomp/>
- Per-commit `report.json` is uploaded as the `GNLJ82_report` workflow artifact.

decomp.dev への登録はまだ行っていない。登録手順は `docs/github_actions.md`
の "decomp.dev integration" に記載済みで、必要になったら有効化する。

## Scope

- **PPC code only.** No game assets (textures, dat, arc, bin, audio, etc.) are
  committed to this repository. The `orig/` and `build/` directories are
  gitignored; users must supply their own legally-obtained copy of `main.dol`.
- The goal is byte-identical reconstruction of `main.dol` from C/C++ source via
  CodeWarrior, using the [`decomp-toolkit`](https://github.com/encounter/decomp-toolkit)
  build pipeline.

## Status

Late-stage matching: most of the DOL links from matched C/C++; the remaining work is near-miss functions and data ownership. See the dashboard above for live numbers.
