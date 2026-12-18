---
repo: "creationix/encantis"
name: "encantis"
description: "A fun language aimed to match wasm semantics, but with infix syntax and an more advanced type system."
readmeQualityOk: true
url: "https://github.com/creationix/encantis"
homepage: "https://encantis.revision.site/"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [97]
stars: 12
forks: 2
openIssues: 146
closedIssues: 315
watchers: 1
contributors: 5
recentReleases: 9
createdAt: "2021-10-03T16:40:20Z"
lastCommitAt: "2026-12-18T14:44:11Z"
lastReleaseAt: "2026-12-18T00:36:22Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero", "release_machine"]
healthScore: 93
undervaluedScore: 79
maintainers: ["creationix"]
openGraphImageUrl: "https://opengraph.githubassets.com/7d9cec77d58c6b4c2ee63b7fddd1d5819416292be422c781c64af7092f0683cc/creationix/encantis"
---

# Encantis

Encantis is a systems programming language that compiles to WebAssembly. It gives you direct control of memory and explicit types, and it compiles to small wasm modules with no runtime.

```ents
// Greatest common divisor, exported for the host to call.
export func gcd(a: u32, b: u32) -> u32 {
  while b != 0 {
    let t = b
    b = a % b
    a = t
  }
  return a
}

test "gcd" {
  assert gcd(12, 18) == 6
  assert gcd(7, 0) == 7
}
```

```sh
encantis test gcd.ents              # run the inline tests
encantis wasm gcd.ents -o gcd.wasm  # compile to a wasm binary (-O to optimize)
```

## Install

Download the archive for your platform from the [latest release](https://github.com/creationix/encantis/releases/latest), unpack it, and put `encantis` (`encantis.exe` on Windows) somewhere on your `PATH`. The binary is self-contained.
