---
repo: "radareorg/r2hermes"
name: "r2hermes"
description: "React Native VM (Hermes Bytecode Library) in C"
readmeQualityOk: true
url: "https://github.com/radareorg/r2hermes"
homepage: "https://www.radare.org/"
language: "C"
languages: ["C"]
languagePcts: [98]
stars: 89
forks: 9
openIssues: 3
closedIssues: 7
watchers: 1
contributors: 10
recentReleases: 0
createdAt: "2025-09-17T11:16:08Z"
lastCommitAt: "2026-12-21T19:16:11Z"
lastReleaseAt: "2026-06-30T12:53:09Z"
status: "thriving"
tags: ["solo_builder", "funded"]
healthScore: 89
undervaluedScore: 48
maintainers: ["radare", "SokolskyNikita", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/ec4faa45db59ba8c3f486a6a44ab15b2848f094f76dc827baf528a6742dc68e2/radareorg/r2hermes"
fundingLinks: ["OPEN_COLLECTIVE:https://opencollective.com/radareorg"]
---

# r2hermes

Meta's React Native Hermes bytecode assembler, disassembler, decompiler, and compation radare2 plugins.

## Features

- Disassemble Hermes bytecode (v51 .. v99)
- Decompile to JavaScript pseudocode
- Assemble instructions
- Parse binary headers
- Verify and fix footer hash (for binary patching)
- Full radare2 integration

## Installing

### From r2pm (recommended)

```bash
r2pm -ci r2hermes
```

### From source

Build the `r2hermes` cli tool and install the `radare2` plugin:

```bash
make && make user-install
```

The same oneliner can be done with meson (to please Windows and anti-make users)

```bash
meson setup build
ninja -C build
ninja -C build install
```

### Debugging

You can do a build with symbols and address sanitizer to help you debugging crashes

```bash
make debug
# or
make asan
```

## Usage

Open a Hermes bytecode file:

```bash
r2 index.android.bundle
```
