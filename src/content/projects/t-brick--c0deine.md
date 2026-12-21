---
repo: "T-Brick/c0deine"
name: "c0deine"
description: "Reference compiler for c0"
readmeQualityOk: true
url: "https://github.com/T-Brick/c0deine"
homepage: "https://theabrick.com/c0/"
language: "Lean"
languages: ["Lean"]
languagePcts: [97]
topics: ["compiler", "lean4"]
stars: 45
forks: 2
openIssues: 3
closedIssues: 5
watchers: 2
contributors: 4
recentReleases: 0
createdAt: "2022-03-18T22:45:26Z"
lastCommitAt: "2026-12-21T19:45:35Z"
lastReleaseAt: "2024-03-17T22:41:57Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 79
undervaluedScore: 46
maintainers: ["T-Brick"]
openGraphImageUrl: "https://opengraph.githubassets.com/9914e64ed3d2a854e662c22c4c15e6c2094452c20ba45f36f41654cb8bdff00d/T-Brick/c0deine"
---

# C0deine
C0deine is a reference compiler for c0. It is written in Lean 4, which allows
us to express the formal semantics in the same language as the compiler itself.
You can try it out in your browser at
[theabrick.com/c0](https://www.theabrick.com/c0/)! Currently, the compiler only
supports targeting WebAssembly.

There is now an experimental interface for writing proofs about C0 code! More
information can be found in [proof.md](https://github.com/T-Brick/c0deine/blob/HEAD/proof.md).

Information about the source languages and standard libraries can be found in
[langs](https://github.com/T-Brick/c0deine/blob/HEAD/langs.md).

## Install

This project requires [Lean4](https://lean-lang.org/lean4/doc/setup.html). The
example programs that evaluate the compiled code requires
[node](https://nodejs.org).

To compile C0deine run:
```sh
lake exe cache get
lake build
```

## Usage

Run `bin/c0c -h` to verify everything compiled correct and to see the help
message. By default, C0deine targets the WebAssembly Text Format (WAT). It also
can target the WebAssembly Binary Format (WASM).
