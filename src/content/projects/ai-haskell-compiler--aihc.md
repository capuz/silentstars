---
repo: "ai-haskell-compiler/aihc"
name: "aihc"
description: "Haskell compiler as a series of reusable libraries"
readmeQualityOk: true
url: "https://github.com/ai-haskell-compiler/aihc"
homepage: "https://aihc.app/"
language: "Haskell"
languages: ["Haskell"]
languagePcts: [87]
topics: ["compiler", "haskell", "vibe-coding"]
stars: 35
forks: 3
openIssues: 29
closedIssues: 226
watchers: 1
contributors: 6
recentReleases: 10
createdAt: "2026-03-05T05:28:58Z"
lastCommitAt: "2026-12-29T09:15:31Z"
lastReleaseAt: "2026-12-10T15:07:43Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 98
undervaluedScore: 58
maintainers: ["lemmih", "stepcut", "jonathanknowles"]
openGraphImageUrl: "https://opengraph.githubassets.com/9e81892acaabfb8d7e994b5a7e32476b1b3afda46dcfeb10b12b2b2dc5171233/ai-haskell-compiler/aihc"
discussionCount: 1
---

AIHC is a new Haskell compiler that AI models wrote.
It builds real Hackage packages.
It builds them quickly, and it makes small executables.

## Why AIHC

- **Fast builds.** AIHC compiles the modules of a package in parallel by default.
- **Small binaries.** AIHC optimizes the whole program and removes the code that the program does not use.
- **Real Haskell.** AIHC accepts GHC language extensions. It builds Hackage packages such as `aeson`, `text`, `containers`, and `vector`.
- **Self-hosting.** AIHC compiles itself. The compiler that AIHC builds makes an identical copy of itself.
- **Its own runtime.** The runtime has a generational garbage collector with short pauses, green threads, and STM.
- **Three backends.** One compiler makes native machine code, LLVM IR, and WebAssembly.

The benchmark site compares AIHC with GHC on each commit.
See [perf.aihc.app](https://perf.aihc.app/) for the build times, the executable sizes, and the run times.

## Install

**macOS on Apple silicon**

```bash
mkdir -p ~/.local/bin
curl -fL https://github.com/ai-haskell-compiler/aihc/releases/latest/download/aihc-apple-arm64.gz | gunzip > ~/.local/bin/aihc
chmod +x ~/.local/bin/aihc
```
