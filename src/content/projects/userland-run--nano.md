---
repo: "userland-run/nano"
name: "nano"
description: "nano — Run real Node.js and other statically linked Linux binaries directly in the browser via a tiny RISC-V user-mode Linux interpreter compiled to WebAssembly. No containers. No servers. Pure client-side execution."
readmeQualityOk: true
url: "https://github.com/userland-run/nano"
homepage: "https://userland-run.github.io/nano/"
language: "JavaScript"
languages: ["JavaScript", "Rust"]
languagePcts: [66, 25]
topics: ["browser", "edge", "nodejs", "userland", "wasm"]
stars: 92
forks: 12
openIssues: 3
closedIssues: 0
watchers: 1
contributors: 3
recentReleases: 3
createdAt: "2026-02-18T14:34:15Z"
lastCommitAt: "2026-11-29T12:24:25Z"
lastReleaseAt: "2026-10-11T13:11:20Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 67
undervaluedScore: 38
maintainers: ["drietsch", "vishvananda"]
openGraphImageUrl: "https://opengraph.githubassets.com/9fbca84fa72c18012c87475d830c5541bdeb3c8877e0ef28ed09582c55ae201f/userland-run/nano"
---

# NanoVM

A RISC-V Linux userland emulator compiled to WebAssembly. Runs BusyBox, Node.js, and the full npm/TypeScript toolchain entirely in the browser — no server required.

> 📚 **Documentation lives at <https://userland.run/docs/>.** This README is a quick orientation; the
> hosted docs cover the CLI/JS API, syscalls, host API, architecture, build, and the full SDK reference.
> NanoVM is the emulator core of **[userland.run](https://userland.run)** — most users consume it through
> the [SDK](https://github.com/userland-run/sdk), the [terminal](https://github.com/userland-run/terminal)
> web component, and the [app catalog](https://github.com/userland-run/catalog) (see
> [Part of userland.run](#part-of-userlandrun) below).

## What it does

NanoVM emulates an RV64GC RISC-V CPU (plus the Zba/Zbb/Zbs/Zicond bit-manipulation extensions) with
110 Linux syscalls — the authoritative list is generated from the code into
[`wasm/nano-syscalls.json`](https://github.com/userland-run/nano/blob/HEAD/wasm/nano-syscalls.json) and checked against [docs/syscalls.md](https://github.com/userland-run/nano/blob/HEAD/docs/syscalls.md) in CI — enough to run:
