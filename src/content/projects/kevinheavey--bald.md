---
repo: "kevinheavey/bald"
name: "bald"
description: "The world's fastest linker 🥚"
readmeQualityOk: true
url: "https://github.com/kevinheavey/bald"
language: "Rust"
languages: ["Rust", "Lean"]
languagePcts: [52, 37]
stars: 79
forks: 3
openIssues: 0
closedIssues: 16
watchers: 0
contributors: 6
recentReleases: 5
createdAt: "2026-10-09T09:05:51Z"
lastCommitAt: "2026-12-26T23:44:13Z"
lastReleaseAt: "2026-12-15T09:57:14Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 100
undervaluedScore: 39
maintainers: ["kevinheavey"]
openGraphImageUrl: "https://opengraph.githubassets.com/80adaf40b868a7bfed7fe771bbfe9f223cb6fd2a861c1339eae4c5a00ccd03ad/kevinheavey/bald"
---

# Bald

Bald is the world's fastest linker for ELF, Mach-O, PE/COFF, and WebAssembly. It achieves superior performance by:

1. Supporting incremental linking.
2. Being significantly faster than competitors even when incremental linking is disabled.

## Cold link benchmarks

| Format | Bald speedup | Benchmark |
| --- | --- | --- |
| ELF | **1.60×** vs Mold | [21 Linux application links](https://github.com/kevinheavey/bald/blob/HEAD/clanker-docs/BENCHMARKS.md#elf-linux-application-links) |
| Mach-O | **1.65×** vs Apple `ld`, **2.56×** vs `ld64.lld` | [13 macOS links](https://github.com/kevinheavey/bald/blob/HEAD/clanker-docs/BENCHMARKS.md#mach-o) |
| PE/COFF | **2.31×** vs RAD, **3.70×** vs LLD | [16 Windows applications](https://github.com/kevinheavey/bald/blob/HEAD/clanker-docs/BENCHMARKS.md#pecoff-windows) |
| WebAssembly | **4.84×** vs LLD, **1.72×** vs Wild | [49 workloads vs LLD and 36 vs Wild, at 8 threads](https://github.com/kevinheavey/bald/blob/HEAD/clanker-docs/BENCHMARKS.md#webassembly-and-many-core) |

These results were measured natively i.e. Mach-O was benchmarked on macOS and PE was benchmarked on Windows Server.
