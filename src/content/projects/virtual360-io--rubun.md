---
repo: "virtual360-io/rubun"
name: "rubun"
description: "Experimental Bun-inspired Rust+C AOT Ruby & Rails ERB compiler on CRuby 4.0 + YJIT (100% vibecoded — do not use in production)"
readmeQualityOk: true
url: "https://github.com/virtual360-io/rubun"
homepage: "https://virtual360-io.github.io/rubun/"
language: "Rust"
languages: ["Rust"]
languagePcts: [77]
stars: 7
forks: 0
openIssues: 1
closedIssues: 1
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-12-14T19:08:24Z"
lastCommitAt: "2026-12-26T10:31:40Z"
lastReleaseAt: "2026-12-16T12:38:39Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 89
undervaluedScore: 56
maintainers: ["victorlcampos"]
openGraphImageUrl: "https://opengraph.githubassets.com/a3a12d96727a8c3e4fd474fe7fc6d4616a61db87e48e6f41a07a412e4eb6fabd/virtual360-io/rubun"
---

# rubun

> **⚠️ EXPERIMENTAL / DO NOT USE IN PRODUCTION**
>
> **Full transparency:** I know **NOTHING** about compilers. This project is **100% vibecoded** with AI coding agents and has **only been tested in internal/experimental environments**.
>
> **Do not run `rubun` in production.** Feel free to read the code, run the benchmarks, inspect the generated Rust, learn from it, or break it — just don't bet production traffic on it.

**Website (English + 🇧🇷 PT-BR):** https://virtual360-io.github.io/rubun/

`rubun` is a Bun-inspired Ahead-of-Time (AOT) Ruby & Rails ERB compiler built with a **Rust + portable C ABI shim** architecture on top of CRuby 4.0 + YJIT.

Unlike closed-world Ruby AOT compilers (such as Spinel) that drop the VM and reject `eval`, `rubun` keeps **CRuby (`libruby`) + YJIT** alive for full Ruby/Rails compatibility (`eval`, `define_method`, monkey-patching, C-extension gems) while compiling eligible Ruby methods, bundled gems, and whole Rails ERB views AOT to native Rust/LLVM machine code (`-O 3`) and accelerating hot Rails runtime paths with SIMD (ARM64 NEON / x86_64 SSE2).

---
