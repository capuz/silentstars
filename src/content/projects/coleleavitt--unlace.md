---
repo: "coleleavitt/unlace"
name: "unlace"
description: "An open-source decompiler in Rust made for the AI era"
readmeQualityOk: true
url: "https://github.com/coleleavitt/unlace"
language: "Rust"
languages: ["Rust"]
languagePcts: [94]
topics: ["arm64", "binary-analysis", "decompiler", "dwarf", "formal-verification", "ios", "macho", "objective-c", "reverse-engineering", "rust"]
stars: 22
forks: 4
openIssues: 65
closedIssues: 172
watchers: 1
contributors: 33
recentReleases: 0
createdAt: "2026-04-29T18:02:56Z"
lastCommitAt: "2026-12-18T14:30:43Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 94
undervaluedScore: 46
maintainers: ["coleleavitt"]
openGraphImageUrl: "https://opengraph.githubassets.com/7d3806280ea48a4d697b98369ac6d62cd9778dd1b70a0374938debcf0de6a7b3/coleleavitt/unlace"
---

Unlace exposes the decisions inside the decompiler as named options that an agent (or a person)
can flip per run, lists them with `unlace catalog`, and speaks `--json`, so an LLM can drive it
end to end. Its engine comes from Kuna, a Rust port of
[Ghidra](https://github.com/NationalSecurityAgency/ghidra)'s decompiler; Unlace adds Apple
platform support and fixes found by comparing its output against IDA 9.5. The formats it reads,
the architectures it is checked on, its output languages, its front ends and what is still
experimental are listed in [docs/status.md](https://github.com/coleleavitt/unlace/blob/HEAD/docs/status.md).

| Measured locally, 2026-11-22 | Unlace | IDA 9.5 |
|---|---|---|
| Type match, perfect functions on a gcc corpus | 16.9% | 12.2% |

## Install

There are no binary releases yet. With a Rust toolchain:

```bash
git clone https://github.com/coleleavitt/unlace && cd unlace
cargo build --release -p unlace-cli -p unlace-slacomp   # the CLI and the SLEIGH compiler
# No spec build step: each language's .sla is compiled from specs/ on first use and cached.
export PATH="$PWD/target/release:$PATH"
```
