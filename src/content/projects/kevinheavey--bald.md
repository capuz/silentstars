---
repo: "kevinheavey/bald"
name: "bald"
description: "The world's fastest linker 🥚"
readmeQualityOk: true
url: "https://github.com/kevinheavey/bald"
language: "Rust"
languages: ["Rust"]
languagePcts: [85]
stars: 74
forks: 3
openIssues: 6
closedIssues: 6
watchers: 0
contributors: 4
recentReleases: 5
createdAt: "2026-10-09T09:05:51Z"
lastCommitAt: "2026-12-17T23:01:45Z"
lastReleaseAt: "2026-12-15T09:57:14Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 90
undervaluedScore: 34
maintainers: ["kevinheavey"]
openGraphImageUrl: "https://opengraph.githubassets.com/e9cc6912c15dd93771c8d6145c518b57e7344837d52b5eddf23a08ed109520ca/kevinheavey/bald"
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
