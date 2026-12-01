---
repo: "MagnarHarestad/MagPlaySID"
name: "MagPlaySID"
description: "Plays C64 .sid tunes and shows them as a tracker would - the MagSID engine as a player"
readmeQualityOk: true
url: "https://github.com/MagnarHarestad/MagPlaySID"
language: "C#"
languages: ["C#"]
languagePcts: [92]
stars: 11
forks: 1
openIssues: 1
closedIssues: 7
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-10-26T16:41:22Z"
lastCommitAt: "2026-12-01T12:01:12Z"
lastReleaseAt: "2026-11-02T01:36:18Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 87
undervaluedScore: 56
maintainers: ["MagnarHarestad"]
openGraphImageUrl: "https://opengraph.githubassets.com/4f9d9dbb3397d4b7172bc006be407e9d0ba9b526fb301d4737d031215d041908/MagnarHarestad/MagPlaySID"
---

# MagPlaySID

A player for Commodore 64 music that shows how a tune is built. A `.sid` plays on an emulated C64,
and you see it as a tracker would - its notes, instruments and effects in rows that scroll with the
music, a scope per voice and a piano lighting each key. Amiga and PC tracker modules play too, each
shown as its tracker shows it, and so do recordings, their notes heard as they play. Windows, macOS
and Linux.

By Magnar Harestad of Censor Design. Built on the engine of the
[MagSID editor](https://github.com/MagnarHarestad/MagSID).

**Website and download: [magnarharestad.github.io/MagPlaySID](https://magnarharestad.github.io/MagPlaySID/)** -
packages for Windows, macOS and Linux on the [releases](https://github.com/MagnarHarestad/MagPlaySID/releases)
page, built by `.github/workflows/magplaysid-release.yml` from a tag `v0.1` and the like (`packaging/magplaysid`).

```bash
dotnet run --project src/MagPlaySID -c Release -- tune.sid
```
