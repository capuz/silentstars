---
repo: "thereisnotime/research-ventuno"
name: "research-ventuno"
description: "Local LLM benchmarks on the Arduino VENTUNO Q (QCS8300): llama.cpp NPU/CPU and Qualcomm Genie"
readmeQualityOk: true
url: "https://github.com/thereisnotime/research-ventuno"
language: "Python"
languages: ["Python"]
languagePcts: [90]
stars: 6
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2026-11-10T09:19:18Z"
lastCommitAt: "2027-01-02T10:43:11Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 79
undervaluedScore: 45
maintainers: ["thereisnotime"]
openGraphImageUrl: "https://opengraph.githubassets.com/eed1f29ed03c8ad96f6cb3075c6c59ade62dcaa9885990ba7ca58a79621278d7/thereisnotime/research-ventuno"
---

# Local LLM inference on the Arduino VENTUNO Q: an empirical evaluation of NPU and CPU backends

- **Hardware:** Arduino VENTUNO Q (Qualcomm QCS8300, Hexagon NPU, 16 GB LPDDR)
- **Engines:** llama.cpp (Hexagon/HTP and CPU backends), Qualcomm Genie (QNN)
- **Data collected:** 2026-11-08 to 2026-12-28 (main suite 11-08 to 11-18; coding, soaks and Aider to 12-28, on three boards from 11-29) · **Status:** complete for the models listed; see §6 for open items

> **Verdict: the VENTUNO Q is not usable for NPU inference without someone standing next to it.** Over five weeks on
> three boards, llama.cpp's NPU path wedged at random on every model size, and the boards froze hard after NPU use
> often enough that every unattended setup tried (hardware watchdog, sysrq reboots, stopping the DSP before reboot)
> still needed a person to pull the power (§5). The "40 TOPS" works out to about 3.5 TOPS with llama.cpp and 8-11
> TOPS with Qualcomm's own runtime (§4.7), and generation is capped by memory bandwidth, so the CPU is nearly as fast
> as the NPU. CPU-only inference was stable (one board ran 6 days without a fault) but slow. If you want a box for
> local LLMs, buy something else.
