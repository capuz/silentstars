---
repo: "XopoIII/LuneBlox"
name: "LuneBlox"
description: "A standalone Luau runtime that runs Luau the way Roblox runs it."
readmeQualityOk: true
url: "https://github.com/XopoIII/LuneBlox"
homepage: "https://xopoiii.github.io/LuneBlox/"
language: "Rust"
languages: ["Rust", "Luau"]
languagePcts: [68, 31]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 44
recentReleases: 10
createdAt: "2026-09-28T01:03:28Z"
lastCommitAt: "2026-11-30T12:36:06Z"
lastReleaseAt: "2026-10-09T13:10:15Z"
status: "thriving"
tags: ["release_machine"]
healthScore: 88
undervaluedScore: 60
maintainers: ["XopoIII", "claude", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/d79a404c620598b7d7c4e5bdc307f91f9841b8aab49f0b6e88410c9684fd8f68/XopoIII/LuneBlox"
---

# LuneBlox

**A standalone Luau runtime that runs Luau the way Roblox runs it.**

[Documentation](https://xopoiii.github.io/LuneBlox/) ·
[Releases](https://github.com/XopoIII/LuneBlox/releases/latest) ·
[Changelog](https://github.com/XopoIII/LuneBlox/blob/HEAD/CHANGELOG.md)

LuneBlox is [Lune](https://github.com/lune-org/lune) with the [Luau](https://luau-lang.org) underneath
changed, bringing standalone tests and measurements closer to the code players run.

```sh
luneblox run script.luau
luneblox setup              # typedefs for luau-lsp, aliased as @lune
luneblox build script.luau  # a standalone executable, carrying the same Luau and flags
```

## Why LuneBlox

Lune 0.10.5 runs Luau 0.709. Roblox had reached 0.740 in September 2026, and on top of the version it runs
Luau with its own set of Luau's fast flags -- Luau ships new compiler and VM work behind flags that
default to off, and Roblox turns them on remotely. A benchmark or a test run on Lune measures a VM no
game runs.

LuneBlox narrows both gaps:
