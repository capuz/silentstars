---
repo: "OddmarDam/filament-manager"
name: "filament-manager"
description: "Linux app for Creality Print filament presets, the K2 printer's material list and CFS slots"
readmeQualityOk: true
url: "https://github.com/OddmarDam/filament-manager"
language: "Rust"
languages: ["Rust"]
languagePcts: [98]
stars: 10
forks: 1
openIssues: 0
closedIssues: 5
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-11-28T22:38:16Z"
lastCommitAt: "2026-12-12T15:07:49Z"
lastReleaseAt: "2026-12-02T18:20:16Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 89
undervaluedScore: 54
maintainers: ["OddmarDam"]
openGraphImageUrl: "https://opengraph.githubassets.com/ae3c393fc105d58e18630980a588e4d90ce792f36e1358550c989c1d272f1bf9/OddmarDam/filament-manager"
discussionCount: 0
---

# Filament Manager for Creality K2 + CFS

A Linux desktop app (Rust, egui; a lightly tested Windows build too) for keeping filament presets in order between
**Creality Print** or **OrcaSlicer**, the **Creality cloud** and a **K2 / K2 Plus / K2 Pro with CFS**.

Unofficial and not affiliated with Creality. It edits Creality Print preset files and, over root SSH,
the printer's own material list. It makes a backup before every change, but use it at your own risk.

**How to use it:** see the [manual](https://github.com/OddmarDam/filament-manager/blob/HEAD/docs/MANUAL.md).

## Why

One filament lives in four places that drift apart: Creality Print's system presets, your user presets,
the Creality cloud, and the printer's material list (which feeds the touchscreen and the CFS slots).
The printer downloads user presets from the cloud and never removes old ones, so its list fills up
with duplicates and `- Copy(1)` leftovers. Third-party spools are not recognised by the CFS's RFID
reader, so their slots have to be set by hand. [docs/protocol.md](https://github.com/OddmarDam/filament-manager/blob/HEAD/docs/protocol.md) explains how it
all fits together.
