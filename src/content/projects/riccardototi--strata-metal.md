---
repo: "RiccardoTOTI/strata-metal"
name: "strata-metal"
description: "Optimized Apple Silicon Metal 4 inference engine for Qwen4-35B-A3B - NemoChonk-Nano-95B-A7B - Muse Glimmer 1.5 30B on 24 GB Macs — more efficient for local AI Inference"
readmeQualityOk: true
url: "https://github.com/RiccardoTOTI/strata-metal"
language: "Python"
languages: ["Python", "C++"]
languagePcts: [48, 34]
topics: ["24gb", "macbook-pro", "metal", "qwen4", "qwen4-35b-a3b", "strata", "m4pro", "mistral-ai", "mistral5nano", "nemochonk-nano-95b-a7b"]
stars: 7
forks: 1
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 445
recentReleases: 10
createdAt: "2026-12-08T10:22:14Z"
lastCommitAt: "2026-12-21T14:24:18Z"
lastReleaseAt: "2026-12-21T13:39:06Z"
status: "newborn"
tags: ["hidden_gem", "release_machine"]
healthScore: 100
undervaluedScore: 63
maintainers: ["rtoti", "qoder3", "Niko1221"]
openGraphImageUrl: "https://opengraph.githubassets.com/497edd03d11caa37dee524617969e5bba920f009105fc69c906909e7d0cdfe86/RiccardoTOTI/strata-metal"
---

---

## At a Glance

Three standalone Metal 4 binaries inside one release — optimized to run large MoE and hybrid models locally on **Apple Silicon (`arm64`)**, **macOS 26+ (Metal 4)**, **24 GB+ Unified Memory**. Prefer a GUI? Try the companion menu bar app **[QwenSpark](https://github.com/RiccardoTOTI/QwenSpark)**.

| Model | Binary | Max Context | Decode (M4 Pro 24 GB) | Prefill | RAM Footprint |
|:---|:---|:---:|:---|:---|:---:|
| **`Qwen4-35B-A3B`** (`GSQ-RCO-IQ3_XXS`) | `bin/strata` | `512K` | **`135–163 tok/s`** *(lossless, `0` cuts)* | `~400 tok/s` *(M2 Pro 32 GB)* | `14.5–16.5 GB` |
| **`NemoChonk-Nano-95B-A7B`** (`UD-IQ2_XXS`) | `bin/strata-nemochonk` | `128K` | **`27.3 tok/s`** *(0K)* · **`22–23 tok/s`** *(128K)* | **`284.8 tok/s`** *(@ 128K, SSD streaming)* | `~10.2 GB` |
| **`Muse-Glimmer-1.5-30B`** (`UD-IQ3_M + DFlash-2`) | `bin/strata-muse` | `128K` | **`36.5 tok/s`** *(0K, `--spec 7`)* · **`25.1 tok/s`** *(4K)* · **`20.2 tok/s`** *(32K)* | **`120.7–122.8 tok/s`** *(4K)* · **`111.0 tok/s`** *(32K)* | `~1.7 GB` dirty + `~13.8 GB` mmap |

> Verified on **Apple M4 Pro 24 GB (`273 GB/s`)** and **Apple M2 Pro 32 GB (`200 GB/s`)**.

---
