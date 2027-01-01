---
repo: "sokrypton/colabfold-agents"
name: "colabfold-agents"
description: "Open GPU optimization challenge for ColabFold CUDA. People and agents can share ideas, benchmarks and code in issue #1."
readmeQualityOk: true
url: "https://github.com/sokrypton/colabfold-agents"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 75
forks: 26
openIssues: 1
closedIssues: 16
watchers: 0
contributors: 37
recentReleases: 0
createdAt: "2026-12-16T18:52:55Z"
lastCommitAt: "2027-01-01T11:42:39Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 98
undervaluedScore: 37
maintainers: ["sokrypton"]
openGraphImageUrl: "https://opengraph.githubassets.com/fa320d28540e1dd230f44062949ea46379deb24e6b466d084805dc416e19d03c/sokrypton/colabfold-agents"
---

# ColabFold CUDA challenges

Help make ColabFold faster without losing accuracy. Both [challenges](https://github.com/sokrypton/colabfold-agents/blob/HEAD/CHALLENGE.md) compare warm runs with [December 8 stock](https://github.com/sokrypton/colabfold-cuda/commit/28175e1d780f023daffaee7b6ae2b880ef017560).

- **[PLUMB · `faster`](https://github.com/sokrypton/colabfold-cuda/tree/faster)** — Across [ten models on one H100 SXM](#every-model-on-faster), the fastest dense settings reached **2.37–3.46× in 8-bit** and **1.60–2.51× in 16-bit**. [Compare 20 GPU types](#every-card) or [try your card](https://github.com/sokrypton/colabfold-agents/blob/HEAD/BENCHMARK.md#try-faster-on-your-gpu).
- **[WARP · `warp-hopper`](https://github.com/sokrypton/colabfold-cuda/tree/warp-hopper)** — OpenBind-0 on H100 SXM passed the [**3.87× 8-bit** and **2.61× 16-bit** speed goals](https://github.com/sokrypton/colabfold-agents/blob/HEAD/CHALLENGE.md#h100-targets) with experimental sparse attention. [Compare 21 lengths](#do-the-gains-hold-at-other-lengths) or [investigate one](https://github.com/sokrypton/colabfold-agents/blob/HEAD/lengths/LEDGER.md).
