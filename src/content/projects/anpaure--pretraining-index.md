---
repo: "anpaure/pretraining-index"
name: "pretraining-index"
description: "Anpaure Pretraining Index: black-box base-model BPB estimation"
readmeQualityOk: true
url: "https://github.com/anpaure/pretraining-index"
homepage: "https://pretraining-index.github.io/"
language: "Python"
languages: ["Python", "HTML"]
languagePcts: [63, 37]
stars: 17
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-11-25T15:42:01Z"
lastCommitAt: "2026-12-18T22:24:23Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 79
undervaluedScore: 40
maintainers: ["anpaure"]
openGraphImageUrl: "https://opengraph.githubassets.com/7226272e57755b11de4741c174e483f6cb9d04bda5812fd37c2f241654bcc5e6/anpaure/pretraining-index"
---

# Anpaure Pretraining Index (ANPI) & Black-Box Perplexity Harness

**Live Interactive Leaderboard:** https://pretraining-index.github.io/ · **Technical Writeup:** https://pretraining-index.github.io/writeup.html (`WRITEUP.md`)

Publish the contents of `docs/` and `anpaure_pretraining_index.html` (as `v1.html`) to the root of [the Pages repository](https://github.com/pretraining-index/pretraining-index.github.io) on `main`. This repository’s `gh-pages` branch forwards existing links to the new site.

The [v3 leaderboard](https://github.com/anpaure/pretraining-index/blob/HEAD/docs/v3.html) covers 106 models. General ANPI averages two standardized scores, five-domain cloze and first-choice continuation accuracy. The reference set stays fixed at 29 models. Two references without Code-Hard responses retain their v2 values for standardization only. Frontier Code combines the 694 retained v2 blanks with the [820 Code-Hard blanks](https://github.com/anpaure/pretraining-index/blob/HEAD/runs/anpi_code_hard_clean82.json). Each bank uses its observed accuracy with fixed weights of 694 and 820, even for incomplete runs.
