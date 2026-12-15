---
repo: "facebookexperimental/triton"
name: "triton"
description: "Github mirror of trition-lang/triton repo."
readmeQualityOk: true
url: "https://github.com/facebookexperimental/triton"
language: "MLIR"
languages: ["MLIR", "Python"]
languagePcts: [45, 36]
stars: 215
forks: 98
openIssues: 32
closedIssues: 1290
watchers: 6
contributors: 230
recentReleases: 6
createdAt: "2024-11-11T17:31:22Z"
lastCommitAt: "2026-12-15T23:28:54Z"
lastReleaseAt: "2026-12-15T07:51:15Z"
status: "thriving"
tags: ["release_machine"]
healthScore: 88
undervaluedScore: 48
maintainers: ["njriasan", "wychi", "htyu"]
openGraphImageUrl: "https://opengraph.githubassets.com/05e60dd56643dd9efc001701c332f3045b6c798ee5770f1fc53ef191c156bbb9/facebookexperimental/triton"
---

# fbtriton

fbtriton is Meta's fork of [Triton](https://github.com/triton-lang/triton). It
tracks upstream closely and adds compiler and language work aimed at one thing:
giving kernel authors real control over warp-level execution on modern GPUs.

**Documentation lives on the project site:
[facebookexperimental.github.io/triton](https://facebookexperimental.github.io/triton/).**

That capability is offered at three levels, from "change nothing" to "write it
yourself":

| | You write | You get | Docs |
|---|---|---|---|
| **AutoWS** | ordinary Triton, plus `warp_specialize=True` on a loop | the compiler partitions the loop into producer/consumer warp groups | [Triton](https://facebookexperimental.github.io/triton/website/triton.html) |
| **TorchTLX** | ordinary PyTorch | Inductor selects TLX-backed templates and fuses epilogues into them | [TorchTLX](https://facebookexperimental.github.io/triton/website/torchtlx.html) |
| **TLX** | the kernel, explicitly | direct access to barriers, TMA, MMA, TMEM, clusters, warp specialization | [TLX](https://facebookexperimental.github.io/triton/website/tlx.html) |
