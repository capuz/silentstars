---
repo: "geerlingguy/windfall"
name: "windfall"
description: "A modern AMD GPU Metal driver for macOS on Arm"
readmeQualityOk: true
url: "https://github.com/geerlingguy/windfall"
language: "C++"
languages: ["C++", "C", "Objective-C"]
languagePcts: [35, 33, 20]
stars: 69
forks: 5
openIssues: 14
closedIssues: 26
watchers: 1
contributors: 5
recentReleases: 0
createdAt: "2026-12-21T05:44:37Z"
lastCommitAt: "2026-12-27T15:43:54Z"
status: "newborn"
tags: ["hidden_gem"]
healthScore: 92
undervaluedScore: 31
maintainers: ["claude", "geerlingguy"]
openGraphImageUrl: "https://opengraph.githubassets.com/488140ebca881d1fd0cf83724791c76f8ad7bdd822b872d6320253244cf2cc6a/geerlingguy/windfall"
---

# Windfall

A Metal driver for AMD Polaris GPUs (RX 400 and RX 500 series), the RX 6700 XT (RDNA2), the Radeon PRO W7700 (RDNA3)
and the RX 9070 XT (RDNA4), under macOS on hardware Apple never shipped them with: the Raspberry Pi 5 (Pectin or Malum)
and the Ampere Altra (Malum).

## Benchmark results

| Benchmark | Pi 5, RX 580 8 GB | Pi 5, RX 6700 XT 12 GB | Pi 5, PRO W7700 16 GB | Ampere Altra, RX 580 8 GB | Ampere Altra, RX 6700 XT 12 GB | Ampere Altra, PRO W7700 16 GB | Ampere Altra, RX 9070 XT 16 GB |
|---|---:|---:|---:|---:|---:|---:|---:|
| Geekbench 7 Metal GPU | [25463](https://browser.geekbench.com/v7/gpu/536374) | [90340](https://browser.geekbench.com/v7/gpu/538681) | [93373](https://browser.geekbench.com/v7/gpu/540574) | [4682](https://browser.geekbench.com/v7/gpu/533753) <sup>1</sup> | [119074](https://browser.geekbench.com/v7/gpu/536071) | [117190](https://browser.geekbench.com/v7/gpu/537853) | [158304](https://browser.geekbench.com/v7/gpu/540763) |
| Llama 3.2 3B prompt processing (tokens/s) | 417.7 | 1141.7 | 1360.6 | 423.9 | 1179.5 | 1382.9 | 2534.2 |
| Llama 3.2 3B token generation (tokens/s) | 59.0 | 107.4 | 109.8 | 62.7 | 123.8 | 128.9 | 182.8 |
