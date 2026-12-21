---
repo: "radareorg/r2unity"
name: "r2unity"
description: "Reverse engineer Unity games with radare2"
readmeQualityOk: true
url: "https://github.com/radareorg/r2unity"
homepage: "https://www.radare.org/"
language: "C"
languages: ["C"]
languagePcts: [93]
topics: ["il2cpp", "reverse-engineering", "unity"]
stars: 45
forks: 5
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 7
recentReleases: 2
createdAt: "2026-05-07T15:03:00Z"
lastCommitAt: "2026-12-21T19:21:56Z"
lastReleaseAt: "2026-10-18T06:17:00Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 77
undervaluedScore: 43
maintainers: ["radare", "dependabot[bot]", "AbhiTheModder"]
openGraphImageUrl: "https://opengraph.githubassets.com/2c11f6094f370fbf556e88fcaee340c0b7c75734ce1ce54432ff9b1ebcbcefa0/radareorg/r2unity"
fundingLinks: ["OPEN_COLLECTIVE:https://opencollective.com/radareorg"]
---

# r2unity

`r2unity` is a command-line tool and radare2 plugin set for inspecting Unity
IL2CPP builds. It parses `global-metadata.dat`, correlates it with the native
IL2CPP binary, and exposes managed metadata for reverse engineering.

## Highlights

- Parses IL2CPP metadata wire versions v24.1+ through v35, plus v38/v39
  metadata used by recent Unity 6 builds.
- Detects companion files for iOS, Android extracted APKs, macOS, Windows,
  Linux, and flat fixture layouts.
- Recovers managed images, assemblies, types, methods, method flags, and `ldstr`
  string literals.
- Resolves method pointers through r_bin symbols/CodeRegistration, with
  r_bin or simple ELF/Mach-O/PE section-scan fallback for stripped binaries.
- Lists P/Invoke and v29+ reverse-P/Invoke metadata, and emits CycloneDX 1.5
  SBOMs for managed assemblies.
- Provides both a core r2 command plugin and an `r_bin` plugin for direct
  `global-metadata.dat` inspection.
- Parses IL2CPP `*.dll-resources.dat` packs and exposes named payloads through
  radare2's resource listing and extraction APIs.
