---
repo: "zstarczali/LZ80N"
name: "LZ80N"
description: "LZ80N - a statically typed, Lua-inspired language compiled to native Z80N code for the ZX Spectrum Next"
readmeQualityOk: true
url: "https://github.com/zstarczali/LZ80N"
homepage: "https://www.c64va.pro/lz80n.html"
language: "Rust"
languages: ["Rust"]
languagePcts: [95]
stars: 8
forks: 1
openIssues: 1
closedIssues: 5
watchers: 2
contributors: 3
recentReleases: 10
createdAt: "2026-11-19T18:08:04Z"
lastCommitAt: "2026-12-31T11:28:44Z"
lastReleaseAt: "2026-12-29T10:53:50Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 96
undervaluedScore: 61
maintainers: ["zstarczali", "gadgetmind"]
openGraphImageUrl: "https://opengraph.githubassets.com/ecaf31b4765856ecefa0867c34cfca8b10fb49f82c9ee0abf0b301dec06d324d/zstarczali/LZ80N"
---

A statically typed, Lua-inspired language that compiles to native Z80N
machine code for the ZX Spectrum Next. No VM, no garbage collector.

Status: **2.2.1** — a complete command-line compiler, and the same compiler
with an IDE on the ZX Spectrum Next itself ([selfhost](https://github.com/zstarczali/LZ80N/blob/HEAD/selfhost/README.md)): typed variables,
multi-dimensional arrays with initialisers, strings, `fixed` point math,
structs and classes, hardware sprites, Layer 2 graphics (lines, circles,
ellipses, triangles, PNG pictures), palettes, AY sound and music, ProTracker 3 modules,
DAC samples, zxnDMA and the zxnDDMA blitter of core 3.03 (pictures and fills),
copper and raster interrupts, tilemap text, inline `asm`, data and code
banking for programs beyond the 31 KB program area (all the memory of a 2 MB
Next), a peephole optimizer, one address for neighbouring array elements,
files on the SD card, a built-in Z80N assembler,
debug information for debuggers,
and a test suite that runs the compiled `.nex` files in a built-in Z80N
emulator. See the [changelog](https://github.com/zstarczali/LZ80N/blob/HEAD/CHANGELOG.md).
