---
repo: "kryptic-sh/infr"
name: "infr"
description: "Pure-Rust, Vulkan-first LLM inference engine"
readmeQualityOk: true
url: "https://github.com/kryptic-sh/infr"
language: "Rust"
languages: ["Rust"]
languagePcts: [93]
stars: 46
forks: 11
openIssues: 2
closedIssues: 25
watchers: 1
contributors: 7
recentReleases: 10
createdAt: "2026-06-26T07:59:46Z"
lastCommitAt: "2026-12-29T00:13:45Z"
lastReleaseAt: "2026-12-18T08:48:10Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded", "release_machine"]
healthScore: 98
undervaluedScore: 45
maintainers: ["mxaddict"]
openGraphImageUrl: "https://opengraph.githubassets.com/7b1cfca3dc8f519f0d53d35c8934232fee028fc5a82d7bf8f2ff12212e581905/kryptic-sh/infr"
fundingLinks: ["GITHUB:https://github.com/mxaddict", "KO_FI:https://ko-fi.com/mxaddict"]
discussionCount: 1
---

# infr

Pure-Rust LLM inference engine — Vulkan-first, with a native Metal backend and a
CPU reference for any mainstream GPU. Early WIP; no CUDA and no llama.cpp
underneath (a source build compiles some dependencies' C/C++ code).

[Quickstart](#quickstart) · [Models](#supported-models) ·
[Benchmarks](#performance) · [Serving](#serving--configuration) ·
[Building](#building) · [Docs](#documentation)

## Quickstart

```bash
brew install kryptic-sh/tap/infr          # macOS
yay -S infr-bin                           # Arch Linux (AUR)
scoop bucket add kryptic-sh https://github.com/kryptic-sh/scoop-bucket
scoop install infr                        # Windows (PowerShell, after the bucket add)
cargo install infr-cli --locked           # from source; needs glslc, see docs/setup.md
```

Prebuilt archives (Linux x86_64/aarch64, macOS, Windows) are on the
[releases page](https://github.com/kryptic-sh/infr/releases). The crate is
`infr-cli` because `infr` on crates.io is another project; it installs `infr`.
