---
repo: "josusanmartin/wirelingo"
name: "wirelingo"
description: "Programmable protocol emulator ASIC (Tiny Tapeout, IHP SG13CMOS5L) - Jane Street ASIC competition entry"
readmeQualityOk: true
url: "https://github.com/josusanmartin/wirelingo"
language: "Python"
languages: ["Python"]
languagePcts: [75]
stars: 33
forks: 3
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-11-07T08:32:18Z"
lastCommitAt: "2026-12-04T19:22:00Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 79
undervaluedScore: 35
maintainers: ["josusanmartin"]
openGraphImageUrl: "https://opengraph.githubassets.com/63d117899e16e1b99f83720515a9525ade0f46c48430094a72fb6478eb605af6/josusanmartin/wirelingo"
---

# Wirelingo

Wirelingo (`protoemu` in the source) is an entry for the [Jane Street Protocol Emulator ASIC Competition](https://blog.janestreet.com/protocol-emulator-asic-competition/) targeting the March 2027 Tiny Tapeout `ttihp27a` shuttle (IHP SG13CMOS5L 130 nm, 8×4 tiles, `1.225 mm²`, ID `0x50453303`). **No target workload protocol is fixed in silicon** (only the SPI/QSPI host control port and Core 0's selectable line-coding menu are fixed logic). Three bit-banging cores—each with a private 256×32 instruction SRAM bank, joinable 8/16-word FIFOs, a 1..32-bit hardware CRC tap, and qualified timeout-bounded `WAIT` instructions—run protocols compiled from our OCaml timing-typed DSL ([`wlcc`](https://github.com/josusanmartin/wirelingo/blob/HEAD/docs/dsl.md)) or assembled offline ([docs/asm.md](https://github.com/josusanmartin/wirelingo/blob/HEAD/docs/asm.md)) and loaded over 1-bit or quad SPI ([docs/isa.md](https://github.com/josusanmartin/wirelingo/blob/HEAD/docs/isa.md)).
