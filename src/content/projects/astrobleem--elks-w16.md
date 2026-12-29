---
repo: "astrobleem/elks-w16"
name: "elks-w16"
description: "Run Windows 3.0 apps on 8086/8088 ELKS without running Windows. A Win16 compatibility layer with native CGA, experimental VGA, and Tandy/PCjr graphics."
readmeQualityOk: true
url: "https://github.com/astrobleem/elks-w16"
language: "C"
languages: ["C", "Python"]
languagePcts: [63, 32]
topics: ["elks", "linux", "windows-3", "windows-3-1", "windows-3-x", "windows-3x"]
stars: 15
forks: 2
openIssues: 0
closedIssues: 1
watchers: 2
contributors: 6
recentReleases: 4
createdAt: "2026-11-11T00:43:38Z"
lastCommitAt: "2026-12-29T15:43:26Z"
lastReleaseAt: "2026-12-25T20:04:02Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 97
undervaluedScore: 54
maintainers: ["astrobleem", "l00nix"]
openGraphImageUrl: "https://opengraph.githubassets.com/eb28153131e5a4e272daefffa868606522404d93d2c9bc8a159e917e265cba1b/astrobleem/elks-w16"
---

# w16 for ELKS

**Run compatible Windows 3.0 applications on 8086/8088 ELKS, without running Windows.**

W16 is a native Win16 compatibility layer. It loads Windows NE executables, implements a growing subset of the Windows API, and uses Nano-X for graphics and input.

[Install with EPT](#install) · [Screenshots](https://github.com/astrobleem/elks-w16/blob/HEAD/docs/gallery.md) · [Build from source](https://github.com/astrobleem/elks-w16/blob/HEAD/docs/build.md) · [Technical guide](https://github.com/astrobleem/elks-w16/blob/HEAD/docs/technical.md)

*Wonderland Royal Pinball, running under W16 in real-mode ELKS.*

## Install

W16 is available from the official [EPT repository](https://ept-repo.com/) as a stable release and a nightly build. With a network-connected ELKS machine and EPT installed:

```sh
ept install w16
```
