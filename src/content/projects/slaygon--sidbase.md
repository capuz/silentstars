---
repo: "slaygon/sidbase"
name: "sidbase"
description: "SIDbase is a modern DAW-like music editor for creating Commodore 64 music. Originally created in 1989 by Slaygon of Censor Design."
readmeQualityOk: true
url: "https://github.com/slaygon/sidbase"
homepage: "https://sidbase.music/"
language: "Rust"
languages: ["Rust"]
languagePcts: [90]
topics: ["c64", "daw", "music", "sid"]
stars: 14
forks: 2
openIssues: 4
closedIssues: 3
watchers: 2
contributors: 1
recentReleases: 0
createdAt: "2026-11-27T13:02:46Z"
lastCommitAt: "2026-12-16T01:00:19Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 76
undervaluedScore: 19
maintainers: ["slaygon"]
openGraphImageUrl: "https://opengraph.githubassets.com/c68a975f9a330249ff464efc0f4f2c233a62bf339fb7f4742a3766f80dfbb3fc/slaygon/sidbase"
---

# SIDbase

SIDbase is a music editor for the Commodore 64's SID chip, laid out like a modern DAW: a song is
clips arranged on the SID's three voices, notes are drawn in a piano roll, and instruments are
shaped on lanes and curves. For those who prefer one, there is a tracker view as well.

What you hear while you edit is the real thing. The editor runs SIDbase's own 6502 player on an
emulated 6502 and plays every write it makes to the SID through reSIDfp, at the cycle it makes
it, so the song you hear is the song it exports as a `.sid` file. Songs from GoatTracker 2,
SID Factory II and SID-Wizard can be imported to go on working on them here.

- Home page: https://sidbase.music/
- Help and community: https://slay.radio/sidbase

## Installing  

* **macOs**:
  - Terminal: `curl -fsSL https://sidbase.music/install.sh | sh`
  - Package: https://sidbase.music/download/sidbase-0.6.6.dmg
* **Windows**: https://sidbase.music/download/sidbase-0.6.6-windows-amd64.exe
* **Linux**: `curl -fsSL https://sidbase.music/install.sh | sh`

## Building

SIDbase is written in Rust, with the SID emulation in C++. With a Rust toolchain
(https://rustup.rs) and a C++ compiler installed:
