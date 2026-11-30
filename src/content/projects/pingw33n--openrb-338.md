---
repo: "pingw33n/OpenRB-338"
name: "OpenRB-338"
description: "ReBirth RB-338 reimplementation"
readmeQualityOk: true
url: "https://github.com/pingw33n/OpenRB-338"
homepage: "https://pingw33n.github.io/OpenRB-338/"
language: "Rust"
languages: ["Rust"]
languagePcts: [88]
stars: 474
forks: 46
openIssues: 4
closedIssues: 11
watchers: 18
contributors: 4
recentReleases: 7
createdAt: "2026-10-26T09:26:16Z"
lastCommitAt: "2026-11-30T12:19:45Z"
lastReleaseAt: "2026-11-26T10:59:37Z"
status: "newborn"
tags: ["solo_builder", "release_machine"]
healthScore: 85
undervaluedScore: 28
maintainers: ["pingw33n"]
openGraphImageUrl: "https://opengraph.githubassets.com/e223c57552ed46270e41b843402914ec1b68c184580f07487174b1fea89d6745/pingw33n/OpenRB-338"
discussionCount: 2
---

# OpenRB-338

OpenRB-338 is a reimplementation of [ReBirth RB-338](https://en.wikipedia.org/wiki/ReBirth_RB-338),
the 1997 software synth of two 303 bass lines, an 808 and a 909, for today's macOS, Linux
and Windows.

## Features

- **Sounds exactly like the original.** The audio engine was rebuilt from ReBirth 2.01 to the
  bit. A song's exported loop equals the original's "Export Loop as Audio File" byte for byte. This
  is tested on over 5,000 songs, 3,054 of them on 135 third-party mods.
- **The whole machine on screen:** the two 303s, the 808 and the 909, the mixer, the delay,
  distortion, PCF and compressor, with pattern and song mode, the loop, shuffle and recording.
- **A scalable vector-graphics panel** in the original's layout and look, drawn from scratch,
  that stays sharp at any window size and pixel density.
- **A classic theme:** View > Classic / Modern switches the standalone's panel to the loaded
  mod's original panel art, fully playable, with a short crossfade between the two.
- **Songs:** opens ReBirth 2.x songs (`.rbs`, RBS 4.0 to 4.2) and ReBirth 1.x songs, and saves
  RBS 4.2 files that the original opens.
