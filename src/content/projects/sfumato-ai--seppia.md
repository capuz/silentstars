---
repo: "sfumato-ai/seppia"
name: "seppia"
description: "Bare-metal C++20/CUDA LLM inference for Qwen4-35B-A3B & Inkling-2-Mini — 568 tok/s DFlash2, 1M native context + CUDA W4A8 vision on one 24 GiB GPU, zero Python"
readmeQualityOk: true
url: "https://github.com/sfumato-ai/seppia"
language: "C++"
languages: ["C++", "Cuda"]
languagePcts: [56, 40]
stars: 84
forks: 11
openIssues: 3
closedIssues: 5
watchers: 0
contributors: 3
recentReleases: 5
createdAt: "2026-12-02T09:00:23Z"
lastCommitAt: "2026-12-07T12:32:14Z"
lastReleaseAt: "2026-12-05T03:14:00Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 90
undervaluedScore: 36
maintainers: ["FrancescoSaverioZuppichini", "lurenss", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/9ae1f9ced99f8a143ab40b998ae39e0a26bf2a833a9bbb15b1e2f2ef7547c73b/sfumato-ai/seppia"
---

Bare-metal C++20 and CUDA LLM inference for Qwen4-35B-A3B and Inkling-2-Mini with 1M context on one 24 GiB GPU

| <a href="#about"><b>Why seppia</b></a> | <a href="#run-1m-context-in-60-seconds"><b>1M Context Quickstart</b></a> | <a href="#how-1m-context-fits-in-24-gib"><b>How 1M Fits in 24 GiB</b></a> | <a href="#benchmarks"><b>Benchmarks</b></a> | <a href="#build"><b>Build</b></a> | <a href="#references--credits"><b>References</b></a> | <a href="#license"><b>Enterprise &amp; License</b></a> |

---

> **Warning**
>
> **Super early beta.** `seppia` is under active development. Expect rough edges and breaking CLI changes.

## About

**You should not need a $30,000 datacenter GPU or a Python stack to run frontier MoEs at hardware speed.**
