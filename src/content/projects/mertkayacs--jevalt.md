---
repo: "mertkayacs/jevalt"
name: "jevalt"
description: "Three 4B decision models for English, Turkish and German, with per-option probabilities, GGUF builds and the Jev API."
readmeQualityOk: true
url: "https://github.com/mertkayacs/jevalt"
homepage: "https://jevalt.mertkayacs.com"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["calibration", "decision-model", "german", "gguf", "jev", "llama-cpp", "turkish", "multilingual", "open-weights", "prompt-injection"]
stars: 9
forks: 3
openIssues: 1
closedIssues: 8
watchers: 0
contributors: 4
recentReleases: 2
createdAt: "2026-10-01T05:54:11Z"
lastCommitAt: "2026-12-15T15:08:26Z"
lastReleaseAt: "2026-12-14T08:02:33Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "hidden_gem"]
healthScore: 94
undervaluedScore: 63
maintainers: ["mertkayacs", "dongheun89", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/e16c29e25401cda42a527b08951eaefe2925c2f086b73d29c593cf1b616e2d37/mertkayacs/jevalt"
discussionCount: 3
---

Open 4B decision models for English, Turkish and German.<br>

JevAlt is a set of three open-weights 4B decision models: Deem-4B for English, Karar-4B for Turkish and Wähler-4B for German. Give a model a situation and your options, and it returns a calibrated probability for each option through TypeSafe's Jev API (`POST /v1/systemone`), for tasks such as routing support tickets or checking a written policy. The Q4_K_M GGUF builds run on a CPU in about 3 GB of RAM. This repo has the `jevalt` server and command line, the training and export code, and links to the weights, the training data and every recorded decision.

---

## Why JevAlt

Small decision models trip over planted instructions, long policies, negations and missing facts; JevAlt trains on each one and publishes the results.
