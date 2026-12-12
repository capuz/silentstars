---
repo: "kevinheavey/bald"
name: "bald"
description: "The world's fastest linker 👨‍🦲"
readmeQualityOk: true
url: "https://github.com/kevinheavey/bald"
language: "Rust"
languages: ["Rust"]
languagePcts: [92]
stars: 70
forks: 3
openIssues: 0
closedIssues: 6
watchers: 0
contributors: 3
recentReleases: 4
createdAt: "2026-10-09T09:05:51Z"
lastCommitAt: "2026-12-12T21:31:10Z"
lastReleaseAt: "2026-12-04T09:26:56Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 100
undervaluedScore: 40
maintainers: ["kevinheavey", "claude"]
openGraphImageUrl: "https://opengraph.githubassets.com/cb927cc7bb4676a3151c1f771b84da89d06a4d293861501e648c53e848b5abc6/kevinheavey/bald"
---

# Bald

Bald is the world's fastest linker for ELF, Mach-O, PE/COFF, and WebAssembly. It achieves superior performance by:

1. Supporting incremental linking.
2. Being significantly faster than competitors even when incremental linking is disabled.

## Cold link benchmarks

| Format | Bald speedup | Benchmark |
| --- | --- | --- |
| ELF | **1.56×** vs Mold | [7 Linux application links](https://github.com/kevinheavey/bald/blob/HEAD/clanker-docs/BENCHMARKS.md#elf-linux-application-links) |
| Mach-O | **1.63×** vs Apple `ld`, **2.53×** vs `ld64.lld` | [13 macOS links](https://github.com/kevinheavey/bald/blob/HEAD/clanker-docs/BENCHMARKS.md#mach-o) |
| PE/COFF | **2.21×** vs RAD, **3.72×** vs LLD | [16 Windows applications](https://github.com/kevinheavey/bald/blob/HEAD/clanker-docs/BENCHMARKS.md#pecoff-windows) |
| WebAssembly | **4.84×** vs LLD, **1.72×** vs Wild | [49 workloads vs LLD and 36 vs Wild, at 8 threads](https://github.com/kevinheavey/bald/blob/HEAD/clanker-docs/BENCHMARKS.md#webassembly-and-many-core) |

These results were measured natively i.e. Mach-O was benchmarked on macOS and PE was benchmarked on Windows Server.
