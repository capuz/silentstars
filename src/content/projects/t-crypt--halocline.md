---
repo: "T-Crypt/halocline"
name: "halocline"
description: "Sparse + Dense. Qwen4 family on one RTX 4090 (sm_89 only)"
readmeQualityOk: true
url: "https://github.com/T-Crypt/halocline"
language: "C++"
languages: ["C++", "Python"]
languagePcts: [56, 20]
topics: ["cuda", "llm-inference", "moe", "qwen", "rtx-4090", "sm89"]
stars: 20
forks: 3
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-11-16T21:26:10Z"
lastCommitAt: "2026-12-04T04:43:51Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 99
undervaluedScore: 46
maintainers: ["T-Crypt", "Bacongineer"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1460588972/8f08ff4a-3265-4244-a240-bdc5f36b61e1"
---

(sm_89), a 24 GB RTX 4090. Qwen4-35B-A3B, Qwen3.8-Flash-Next and Qwen3.8-27B. Each result names the run directory that produced it.

## Branches

This branch, `main`, is the default install and the one the rest of this README describes. Three optional research
branches add other weights for people who want them: install none, one or more, alone or beside `main`. Only `main` is
supported; the others are published for people to build and test on their own.
Each keeps its own docs, configs and data under `branches/<name>/`; an engine change a branch needs for its model is
listed in that folder's README.
