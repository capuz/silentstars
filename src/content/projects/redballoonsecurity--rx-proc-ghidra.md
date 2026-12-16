---
repo: "redballoonsecurity/rx-proc-ghidra"
name: "rx-proc-ghidra"
description: "Renesas RX processor module for Ghidra"
readmeQualityOk: true
url: "https://github.com/redballoonsecurity/rx-proc-ghidra"
language: "Java"
languages: ["Java"]
languagePcts: [100]
stars: 41
forks: 18
openIssues: 0
closedIssues: 1
watchers: 4
contributors: 4
recentReleases: 2
createdAt: "2019-06-26T17:02:44Z"
lastCommitAt: "2026-12-16T16:45:15Z"
lastReleaseAt: "2026-12-10T10:11:57Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 75
undervaluedScore: 41
maintainers: []
openGraphImageUrl: "https://opengraph.githubassets.com/2d93328d96e289011969831953bb3c690c6cedf24c1956ca7763e68d260b363d/redballoonsecurity/rx-proc-ghidra"
---

# rx-proc-ghidra

This Ghidra module adds support for disassembling and decompiling Renesas RX architecture binaries.

## Languages

| Language ID      | Instruction set | Example devices                         |
|------------------|-----------------|-----------------------------------------|
| `RX:LE:32:RXv2`  | RXv1 / RXv2     | RX62T, RX63N, RX65N, RX66T, ...         |
| `RX:LE:32:RXv3`  | RXv3            | RX72N, RX72M, RX66N, RX671, ...         |
| `RX:BE:32:RXv2`  | RXv1 / RXv2, big-endian data | as above, MDE = big endian |
| `RX:BE:32:RXv3`  | RXv3, big-endian data        | as above, MDE = big endian |

RXv3 is a superset of RXv2, so ELF files with `e_machine == EM_RX` (173) are imported as
`RX:LE:32:RXv3` (or `RX:BE:32:RXv3` for big-endian ELF files) by default. Choose the RXv2
variant manually to restrict decoding to RXv2. See [Big-endian data](#big-endian-data-mde--big-endian)
for the `RX:BE` languages.

Source files (`data/languages`):
