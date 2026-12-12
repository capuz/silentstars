---
repo: "maci0/openmiles"
name: "openmiles"
description: "An open source reimplementation of the Miles Sound System for older games"
readmeQualityOk: true
url: "https://github.com/maci0/openmiles"
language: "Zig"
languages: ["Zig"]
languagePcts: [85]
topics: ["audio", "game-preservation", "miles-sound-system", "reverse-engineering", "zig"]
stars: 16
forks: 2
openIssues: 0
closedIssues: 1
watchers: 2
contributors: 3
recentReleases: 10
createdAt: "2026-04-14T03:49:14Z"
lastCommitAt: "2026-12-12T21:31:18Z"
lastReleaseAt: "2026-12-12T00:49:26Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 100
undervaluedScore: 60
maintainers: ["maci0"]
openGraphImageUrl: "https://opengraph.githubassets.com/6ae5bbd76d3019c47ba0f750ebcb2bb6f4f147528898d2e4182c1b0441e8542b/maci0/openmiles"
---

---

OpenMiles is a clean-room reimplementation of the **Miles Sound System (MSS)** in [Zig](https://ziglang.org/): a drop-in `mss32.dll` replacement for legacy Windows games on modern systems and under [Wine](https://www.winehq.org/).

`-Dmss-version` selects the historical MSS export table. Every swept build
(**v3, v4, v5, v6.1, v6.5, v7, v8, v9**) reproduces its reference
`mss32.dll`'s decorated stdcall table with **zero missing exports**.
`scripts/check_all_versions.sh` verifies this by diffing decorated names parsed
from the PE tables. `6`, `6.0`, and `6.6` lack committed reference DLLs.
`scripts/check_versions.py` lists them as unswept, and `scripts/check_header.py`
checks them against the export table.

It replaces the proprietary MSS audio stack with [miniaudio](https://miniaud.io/) for output, [TinySoundFont](https://github.com/schellingb/TinySoundFont) for MIDI synthesis, and native MP3 and WAV decoders in place of MSS's proprietary ASI plugins, plus FLAC, which the original MSS lacks. Ogg Vorbis stays with an external `Mssogg.asi` plugin when a game ships one: no Vorbis decoder is compiled in.
