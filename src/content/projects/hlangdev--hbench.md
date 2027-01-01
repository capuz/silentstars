---
repo: "hlangdev/hbench"
name: "hbench"
description: "Benchmark repo for various languages to compare against each other"
readmeQualityOk: true
url: "https://github.com/hlangdev/hbench"
homepage: "https://langbench.org/"
language: "Python"
topics: ["alien", "benchmark", "benchmarking", "benchmarks", "blood-lang", "c", "cpp", "fire-lang", "h", "hv"]
stars: 8
forks: 6
openIssues: 1
closedIssues: 1
watchers: 0
contributors: 2
recentReleases: 9
createdAt: "2026-12-06T08:57:10Z"
lastCommitAt: "2027-01-01T07:18:26Z"
lastReleaseAt: "2026-12-31T21:13:50Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine", "fork_magnet"]
healthScore: 74
undervaluedScore: 68
maintainers: ["buntatoes", "taserob"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1485570645/7f5560ad-7844-43d6-b14f-46c249b92fe7"
discussionCount: 1
promoted: true
---

# hbench

Cross-language benchmark and code-conciseness suite powering **[langbench.org](https://langbench.org)**. Every supported language implements the same deterministic algorithms, inputs, and exact `RESULT=` checksum outputs, anchored against **C (`gcc -O3`)** as the `1.000x` (`100.0`) control.

## Purpose

`hbench` provides single-threaded and multi-threaded synthetic workloads for compiler codegen inspection, runtime and GC profiling, regression tracking, and cross-language code-conciseness comparisons. Every workload prints a deterministic `RESULT=...` line that the harness verifies for exact equality across all selected languages before recording results.

The repository also includes the native `hlbench` CLI, the `hlbench-gui` desktop Levenshtein distance explorer written in H, and the static site source for `langbench.org`.
