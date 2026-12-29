---
repo: "nsYW/EU4-Perf-Accelerator"
name: "EU4-Perf-Accelerator"
description: "100% bit-exact native x64 C++ engine & script JIT performance accelerator for Europa Universalis IV 1.37.5.0"
readmeQualityOk: true
url: "https://github.com/nsYW/EU4-Perf-Accelerator"
language: "C++"
languages: ["C++"]
languagePcts: [96]
stars: 64
forks: 2
openIssues: 0
closedIssues: 8
watchers: 3
contributors: 2
recentReleases: 10
createdAt: "2026-11-27T12:11:36Z"
lastCommitAt: "2026-12-29T13:52:29Z"
lastReleaseAt: "2026-12-10T10:03:26Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 99
undervaluedScore: 40
maintainers: ["nsYW", "molkemon"]
openGraphImageUrl: "https://opengraph.githubassets.com/e2ce050af4bbc94e3c06d557e9c0e3423be94a0a0b2eadc877c263391883822c/nsYW/EU4-Perf-Accelerator"
---

# EU4 Performance Accelerator `v3.3.6` (`1.37.5 x64`)

**English** | [简体中文](https://github.com/nsYW/EU4-Perf-Accelerator/blob/HEAD/README_CN.md)

A native Windows x64 C++ performance plugin for **Europa Universalis IV `1.37.5` (Windows x64 / Steam Proton — Steam, GOG, Epic, and Extended-PE builds via default Pure 0-RVA dynamic resolution)**.

It eliminates algorithmic, threading, script-interpreter, rendering-coupling, I/O, memory-allocation, and MP save-transfer bottlenecks inside the Clausewitz engine and script-heavy total conversions (**MEIOU & Taxes 3.0**, **Anbennar**, **Fengyun 2000**, **Voltaire's Nightmare**, and **Vanilla**), under strict compatibility guarantees:
- Does not modify any base-game or mod `.txt` script files.
- Does not skip simulation days, simplify AI evaluation, or alter save formats / checksums.
- Preserves 100% deterministic execution order, verified with **>3.5 billion** live `verify_rk = 1` shadow checks across **M&T 3.0 (>2.3B checks incl. 1.25B pure 0-RVA checks, 0 mismatches)** and **Anbennar (>1.2B checks incl. 430M triggers, 0 mismatches)** plus full dual-save consistency audits yielding **0 systematic discrepancies**.

---
