---
repo: "arhen/pi-blood"
name: "pi-blood"
description: "pi, a coding agent for the terminal, ported to Blood. Alpha."
readmeQualityOk: true
url: "https://github.com/arhen/pi-blood"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [77]
stars: 74
forks: 4
openIssues: 6
closedIssues: 4
watchers: 0
contributors: 1
recentReleases: 9
createdAt: "2026-12-26T07:17:14Z"
lastCommitAt: "2026-12-29T11:09:38Z"
lastReleaseAt: "2026-12-29T11:56:49Z"
status: "newborn"
tags: ["solo_builder", "needs_contributors", "hidden_gem", "release_machine"]
healthScore: 68
undervaluedScore: 33
maintainers: ["arhen"]
openGraphImageUrl: "https://opengraph.githubassets.com/8055befbadae8cc2f94a300df64ed19c66e98ef74d9035d4041726dfacda01a4/arhen/pi-blood"
---

# pi-blood

[pi](https://github.com/earendil-works/pi), a coding agent for the terminal, ported to
[Blood](https://blood-lang.org/).

> **Warning**
>
> **pi-blood is alpha (`0.1.8-alpha`) and will change a lot, with no backward compatibility before `1.0`.** It targets
> Blood `0.0.23`.

> **Note**
>
> All of the code in this port was written by AI, so expect AI slop. The architecture and the decisions were shaped by
> the maintainer and AI together.

## Install

For Macs with Apple Silicon and macOS 15 or newer, and for Linux on x86-64 or arm64 with glibc 2.35 or newer (Ubuntu
22.04, Debian 12). On x86-64 the processor needs AVX2. Nothing to build:

```sh
curl -fsSL https://raw.githubusercontent.com/arhen/pi-blood/main/install.sh | sh
```

It puts one program, `pi-blood`, in `~/.local/bin`.

For Windows 10 or newer on x86-64 with AVX2, in PowerShell. Commands run in the bash of [Git for
Windows](https://git-scm.com/download/win), so install that first. The Windows version is a preview, new and less tested:

```powershell
irm https://raw.githubusercontent.com/arhen/pi-blood/main/install.ps1 | iex
```
