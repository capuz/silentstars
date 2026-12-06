---
repo: "davidkalil10/n-launcher"
name: "n-launcher"
description: "Switch 1 & 2 Homebrew game launcher for Switch 2"
readmeQualityOk: true
url: "https://github.com/davidkalil10/n-launcher"
language: "C++"
languages: ["C++", "C"]
languagePcts: [43, 43]
stars: 52
forks: 2
openIssues: 2
closedIssues: 16
watchers: 5
contributors: 2
recentReleases: 10
createdAt: "2026-11-25T15:47:37Z"
lastCommitAt: "2026-12-06T12:17:31Z"
lastReleaseAt: "2026-11-27T13:40:18Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "funded", "release_machine"]
healthScore: 98
undervaluedScore: 40
maintainers: ["davidkalil10", "chinchila"]
openGraphImageUrl: "https://opengraph.githubassets.com/78a18a8a09f4b54f820151fc0968e01dcf2add5dad88f2a3fdd1d2c1533e4e57/davidkalil10/n-launcher"
fundingLinks: ["KO_FI:https://ko-fi.com/davidkalil10"]
---

# N Launcher

Nintendo Switch 2 homebrew for preparing and launching **Switch 2 NUP** backups and **(experimental) Switch 1 `.nsp` / `.xci` / `.nsz`** backups directly on the console, without building a separate NRO for each game on a PC. The same browser accepts **single-file NUP/NSP/XCI/NSZ** and **split folders containing `00`, `01`, …**.

## Current status

- **In-app updates:** automatic startup checks and in-console installation through `0.0.38` have been validated. Game data, memory profiles and saves are preserved.
- **Experimental Switch 1 NSP/XCI/NSZ support:** starting with `0.0.23` (expanded through `0.0.25` with `.nsz`, BKTR update patching, `fsp-ldr` donor inspection, extracted library scanning, flexible file/preparation deletion and NPDM donor requirements), Switch 1 `.nsp`, `.xci` and `.nsz` games (single-file and split `00`/`01`/`02`…) can be extracted on-console using your `prod.keys` and launched via **official kaiHEN 20261128.1+ LayeredFS**.
- **Experimental status:** N Launcher remains experimental. Compatibility and validation results apply to the individual titles, host titles and features tested.
