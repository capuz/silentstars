---
repo: "tsupplis/cpm86-cmdtools"
name: "cpm86-cmdtools"
description: "CP/M-86 .cmd file tools"
readmeQualityOk: true
url: "https://github.com/tsupplis/cpm86-cmdtools"
homepage: "https://tsupplis.github.io"
language: "C"
languages: ["C"]
languagePcts: [75]
topics: ["cpm", "cpm86", "ccpm", "cpm22", "os", "vintage", "c", "assembler", "assembler-x86", "assembly-8086"]
stars: 13
forks: 1
openIssues: 0
closedIssues: 1
watchers: 3
contributors: 2
recentReleases: 6
createdAt: "2020-11-01T14:45:12Z"
lastCommitAt: "2026-12-20T09:38:01Z"
lastReleaseAt: "2026-11-03T02:01:53Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero", "release_machine"]
healthScore: 97
undervaluedScore: 70
maintainers: ["tsupplis", "johnsonjh"]
openGraphImageUrl: "https://opengraph.githubassets.com/8a3b0bb1918eb9b6d400c785826b07129d3e418e5971110ab29edd8358b1ada6/tsupplis/cpm86-cmdtools"
---

# CP/M-86 CMD Tools

## Synopsis

Simple tools collected to facilitate the cross development of executables running on CP/M-86.

| Tool | Description |
|------|-------------|
| `cmdinfo` | Details the structure of a .CMD file and can extract CODE, DATA and EXTRA segments |
| `cmdmod`  | Creates/modifies/deletes CMD groups or sets/resets raw header flag bits |
| `bin2cmd` | Converts a flat binary image (DOS .COM binary) to a .CMD (8080 model) |
| `h862bin` | Converts ASM-86 H86 to a flat binary image |
| `hex2bin` | Converts old Intel HEX to a flat binary image |
| `h862cmd` | Converts ASM-86 H86 directly to a .CMD file (GENCMD clone) |
| `bin2asm` | Converts binary bytes to NASM or MASM/ASM86 data declarations |
| `exe2cmd` | Converts a .EXE file (DOS .EXE binary) to a .CMD (small model) |

`bin2cmd` and `exe2cmd` originate from John Elliott's code.

## cmdinfo Usage

```
cmdinfo file.cmd [...]
     - displays CMD headers

cmdinfo -e file.cmd
     - extracts code segments  (c<index>-<base>.bin)
     - extracts data segments  (d<index>-<base>.bin)
     - extracts extra segments (e<index>-<base>.bin)
```
