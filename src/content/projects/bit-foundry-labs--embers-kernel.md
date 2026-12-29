---
repo: "bit-foundry-labs/embers-kernel"
name: "embers-kernel"
description: "An original x86-64 operating system kernel exploring memory management, scheduling, capability-based security, and the foundations of AI-native computing."
readmeQualityOk: true
url: "https://github.com/bit-foundry-labs/embers-kernel"
language: "Rust"
languages: ["Rust", "Python"]
languagePcts: [69, 25]
stars: 21
forks: 3
openIssues: 8
closedIssues: 11
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2026-11-08T18:42:06Z"
lastCommitAt: "2026-12-29T17:04:41Z"
status: "newborn"
tags: ["solo_builder", "needs_contributors", "hidden_gem"]
healthScore: 89
undervaluedScore: 39
maintainers: ["brittneyleighb", "crichalchemist", "Copilot"]
openGraphImageUrl: "https://opengraph.githubassets.com/4459293c9b12291a8058f7e3a1fb1e390f22c2dbfc7e0ad60d8efef325af805c/bit-foundry-labs/embers-kernel"
---

# Embers Kernel

**An open-source, Rust-first microkernel research project for AI-oriented operating systems.**

Embers boots a freestanding Rust `no_std` kernel on x86-64 in QEMU. It handles early CPU exceptions and tracks physical frames. **The next milestone is taking ownership of paging.** Today, the kernel still runs on the stack and page tables supplied by Limine, the bootloader.

We're investigating what the kernel should control when applications and AI agents compete for CPU time, memory, and eventually accelerator resources. The aim is a small, predictable enforcement layer: capability-based authority, explicit resource budgets, isolation, and measurable performance.

**This is a research effort, not a working general-purpose operating system or a benchmark-proven AI-optimized kernel.**
