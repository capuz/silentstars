---
repo: "davidkalil10/n-launcher"
name: "n-launcher"
description: "Switch 1 & 2 Homebrew game launcher for Switch 2"
readmeQualityOk: true
url: "https://github.com/davidkalil10/n-launcher"
language: "C++"
languages: ["C++", "C"]
languagePcts: [50, 34]
stars: 95
forks: 8
openIssues: 9
closedIssues: 36
watchers: 5
contributors: 5
recentReleases: 10
createdAt: "2026-11-25T15:47:37Z"
lastCommitAt: "2026-12-25T03:53:49Z"
lastReleaseAt: "2026-11-27T13:40:18Z"
status: "newborn"
tags: ["hidden_gem", "funded", "release_machine"]
healthScore: 91
undervaluedScore: 36
maintainers: ["davidkalil10", "chinchila", "ignotusbucius"]
openGraphImageUrl: "https://opengraph.githubassets.com/e7e3c6e2cd9eb6beee311d2378eacf74546beb822c3dd1bd76e761bfd3140da6/davidkalil10/n-launcher"
fundingLinks: ["KO_FI:https://ko-fi.com/davidkalil10"]
---

# N Launcher

Nintendo Switch 2 homebrew for preparing and launching **Switch 2 NUP** backups and **Switch 1 `.nsp` / `.xci` / `.nsz` / `.nup`** backups directly on the console, without building a separate NRO for each game on a PC. The same browser accepts **single-file NUP/NSP/XCI/NSZ** and **split folders containing `00`, `01`, …**.

## Current status

- **In-app updates:** automatic startup checks and in-console installation through `0.0.47` have been validated. Game data, memory profiles and saves are preserved.
- **Switch 2 NUP features:** supports raw, Zstd, **LZ4B** (streaming 64 KiB block-compressed codec 2), and **ZBIC** NSOs (up to `1024 MiB` per module), multi-base NUPs, `aoc:u` DLC isolation, unified **Multi-Mod Manager** (`mods/<ModName>/romfs/` + `exefs/*.ips`/`*.ips32`), per-game memory/GPU overrides (`<folder>/told`), and automatic built-in fixes (e.g. *Kirby and the Forgotten Land SW2*, *Hyrule Warriors: Age of Imprisonment*, and *ELDEN RING Tarnished Edition*).
