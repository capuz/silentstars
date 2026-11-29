---
repo: "ELF-Nigel/ELF-HyperVisor"
name: "ELF-HyperVisor"
description: "A Windows x64 hypervisor  (Intel VT-x + AMD-V) that mirrors TinyHook's philosophy: minimal, self-contained, fast iteration. This repo ships a usermode-safe build that compiles in CI, plus kernel driver implementation."
readmeQualityOk: true
url: "https://github.com/ELF-Nigel/ELF-HyperVisor"
language: "C"
languages: ["C"]
languagePcts: [92]
stars: 11
forks: 3
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 2
createdAt: "2026-03-02T17:20:44Z"
lastCommitAt: "2026-11-29T12:20:17Z"
lastReleaseAt: "2026-11-29T12:22:45Z"
status: "thriving"
tags: []
healthScore: 68
undervaluedScore: 22
maintainers: ["ELF-Nigel"]
openGraphImageUrl: "https://opengraph.githubassets.com/1b4d007692a8b32d2780f0459c3ad7acf3e68bde40fe6968e8731d276d00869f/ELF-Nigel/ELF-HyperVisor"
---

# elf hypervisor

Developed by Nigel
See `docs/README.md` for full documentation.

## test a prerelease

download a windows x64 package from [releases](https://github.com/ELF-Nigel/ELF-HyperVisor/releases),
extract it, and run `hvselftest.exe`. use `hvselftest.exe --json` to save a report
for an issue. the package also includes regression tests and `test_release.ps1`.
this is a developer base: the kernel skeleton is preserved, and software test
success does not prove hardware virtualization or efi boot works.
