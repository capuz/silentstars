---
repo: "weizhiao/Relink"
name: "Relink"
description: "A customizable ELF loader and runtime linker in Rust. Load, relocate, and link ELF binaries across architectures and address spaces."
readmeQualityOk: true
url: "https://github.com/weizhiao/Relink"
homepage: "https://docs.rs/elf_loader"
language: "Rust"
languages: ["Rust"]
languagePcts: [99]
topics: ["elf-loader", "rust", "linker", "dynamic-linking", "elf", "embedded", "kernel", "loader", "no-std", "osdev"]
stars: 160
forks: 32
openIssues: 2
closedIssues: 21
watchers: 2
contributors: 14
recentReleases: 3
createdAt: "2024-11-14T16:48:10Z"
lastCommitAt: "2027-01-02T10:44:28Z"
lastReleaseAt: "2026-12-27T14:19:33Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "funded"]
healthScore: 96
undervaluedScore: 50
maintainers: ["weizhiao", "dependabot[bot]", "czz02"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/888586307/aaeeb81f-2797-410b-a96c-9fefcf9b2483"
fundingLinks: ["KO_FI:https://ko-fi.com/wzhao", "CUSTOM:https://github.com/weizhiao/weizhiao/blob/main/wechat.png"]
discussionCount: 3
---

# Relink: Rust ELF Loader and Runtime Linker

Relink is a Rust ELF loader and runtime linker for plugins, JITs, and custom runtimes.
You choose where to map each image and which modules supply its symbols.

[Quick start](#quick-start) · [Benchmarks](#benchmarks) · [Platforms](#platform-support) · [Examples](https://github.com/weizhiao/Relink/blob/main/examples/README.md) · [API docs](https://docs.rs/elf_loader)

## Highlights

- **Load from files or memory** — Work with shared libraries, executables, and relocatable objects (`.o` / `.ko`).
- **Control runtime linking** — Choose dependency search paths and symbol scopes. Use lazy binding, TLS, and versioned symbols.
- **Load across architectures** — Relocate an image for another target, even when its runtime address differs from the host buffer address.
- **Run on bare metal** — Supply a memory backend for a `no_std` kernel or firmware. Use observers to customize loading and relocation.
- **Tune large workloads** — Enable transparent huge pages on Linux to reduce instruction TLB misses. See the [benchmarks](#benchmarks).
