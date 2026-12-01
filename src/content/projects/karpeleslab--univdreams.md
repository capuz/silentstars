---
repo: "KarpelesLab/univdreams"
name: "univdreams"
description: "Universal decompiler + compiler in Rust: ELF, PE, Mach-O, 6502 round-trip byte-identically through a readable .ud source language."
readmeQualityOk: true
url: "https://github.com/KarpelesLab/univdreams"
homepage: "https://karpeleslab.github.io/univdreams/"
language: "Rust"
languages: ["Rust"]
languagePcts: [99]
topics: ["6502", "aarch64", "binary-analysis", "compiler", "decompiler", "disassembler", "elf", "mach-o", "pe", "reverse-engineering"]
stars: 8
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 2
createdAt: "2026-05-09T21:25:35Z"
lastCommitAt: "2026-12-01T09:02:55Z"
lastReleaseAt: "2026-11-07T09:33:52Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 81
undervaluedScore: 55
maintainers: ["MagicalTux", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/6676c6b41f790922c382a11a92b2eea5db36d21248f48ae000d60ee7c28810fe/KarpelesLab/univdreams"
---

# univdreams

A universal compiler **and** decompiler suite. The premise:

> Given a compiled binary `B`, produce source `S` such that compiling `S` reproduces `B` **byte for byte**.

**Try it in your browser:** <https://karpeleslab.github.io/univdreams/>

Most decompilers paraphrase. They lose the choices a compiler made — register allocation, instruction encoding, instruction order, padding, jump-table layout — and a recompile of their output is structurally similar but not identical to the input. univdreams treats those choices as first-class information in the source language: they live in attributes/directives that pin the compiler back to the same shape on the way out.

## Status

**The headline property is working and defended on every push, for every format:**

```
lower_to_{elf,pe,macho,raw}(parse(decompile_to_text(bin)))   ==   bin-bytes
```
