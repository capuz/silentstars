---
repo: "weizhiao/Relink"
name: "Relink"
description: "A fast, customizable ELF loader and runtime linker written in Rust, with no_std support."
readmeQualityOk: true
url: "https://github.com/weizhiao/Relink"
language: "Rust"
languages: ["Rust"]
languagePcts: [99]
topics: ["elf-loader", "rust", "linker", "dynamic-linking", "elf", "embedded", "kernel", "loader", "no-std", "osdev"]
stars: 154
forks: 31
openIssues: 4
closedIssues: 18
watchers: 2
contributors: 14
recentReleases: 2
createdAt: "2024-11-14T16:48:10Z"
lastCommitAt: "2026-11-30T15:21:21Z"
lastReleaseAt: "2026-11-07T14:27:40Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "funded"]
healthScore: 93
undervaluedScore: 46
maintainers: ["weizhiao", "dependabot[bot]", "czz02"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/888586307/aaeeb81f-2797-410b-a96c-9fefcf9b2483"
fundingLinks: ["KO_FI:https://ko-fi.com/wzhao", "CUSTOM:https://github.com/weizhiao/weizhiao/blob/main/wechat.png"]
discussionCount: 3
---

# Relink: Rust ELF Loader and Runtime Linker

Relink is a Rust ELF loader and runtime linker for plugins, JITs, and custom runtimes. Take control of dependency resolution, symbol binding, memory layout, and the loading lifecycle.

[Quick start](#quick-start) · [Performance](#benchmarks) · [Platforms](#platform-support) · [Examples](https://github.com/weizhiao/Relink/blob/main/examples/README.md) · [API docs](https://docs.rs/elf_loader)

## Highlights

- **Flexible inputs:** load shared libraries, executables, and relocatable objects (`.o` / `.ko`) from files or memory.
- **Control over linking:** customize dependency resolution, symbol scopes, and relocation; observe or intervene in loading through observers.
- **Fit your runtime:** `no_std` support with replaceable mmap and memory-access backends for kernels, embedded systems, or remote memory.

## Benchmarks

Across the 10 system libraries in this run, Relink used **6–33% less load time in
9 libraries**, with PCRE2 about 0.3% slower, compared with `libloading` 0.9.0 (glibc).
Symbol-hit time was **about one-third** of `libloading` across all 10 libraries.
Figures show means and 95% confidence intervals; lower is better.
