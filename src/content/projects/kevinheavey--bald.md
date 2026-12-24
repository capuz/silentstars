---
repo: "kevinheavey/bald"
name: "bald"
description: "The world's fastest linker 🥚"
readmeQualityOk: true
url: "https://github.com/kevinheavey/bald"
language: "Rust"
languages: ["Rust", "Lean"]
languagePcts: [59, 29]
stars: 78
forks: 3
openIssues: 1
closedIssues: 15
watchers: 0
contributors: 6
recentReleases: 5
createdAt: "2026-10-09T09:05:51Z"
lastCommitAt: "2026-12-24T10:48:03Z"
lastReleaseAt: "2026-12-15T09:57:14Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 99
undervaluedScore: 38
maintainers: ["kevinheavey"]
openGraphImageUrl: "https://opengraph.githubassets.com/f301f563b391e6b52f31c028013e4e94f2cdfd929ac7878bcc546e8a717d6c18/kevinheavey/bald"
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
