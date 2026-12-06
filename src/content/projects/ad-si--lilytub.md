---
repo: "ad-si/LilyTub"
name: "LilyTub"
description: "Rust implementation of the LilyPond music engraver and a web-based LilyPond editor"
readmeQualityOk: true
url: "https://github.com/ad-si/LilyTub"
homepage: "https://lilytub.ad-si.com"
language: "Rust"
languages: ["Rust", "Scheme"]
languagePcts: [62, 25]
topics: ["engraving", "lilypond", "music", "sheet-music", "sheetmusic"]
stars: 14
forks: 2
openIssues: 0
closedIssues: 5
watchers: 1
contributors: 2
recentReleases: 10
createdAt: "2026-11-28T19:30:01Z"
lastCommitAt: "2026-12-06T12:24:01Z"
lastReleaseAt: "2026-12-01T18:31:58Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "funded", "release_machine"]
healthScore: 100
undervaluedScore: 59
maintainers: ["ad-si"]
openGraphImageUrl: "https://opengraph.githubassets.com/b13eafdd473b3ae3fed5bb0a3ed3941f406825817d3ca40d858830c862da43fb/ad-si/LilyTub"
fundingLinks: ["GITHUB:https://github.com/ad-si"]
---

# LilyTub

A Rust implementation of the [LilyPond](https://lilypond.org) music engraver,
tracking GNU LilyPond 2.26.0.

**Status: beta.** LilyTub compiles scores to MIDI, PDF, PostScript and SVG.
Of the 2097 regression tests in LilyPond's source tree, all 2075 that
LilyPond renders to SVG give byte-identical SVG files in LilyTub, and their
MIDI files are byte-identical too (`make regression-diff`). Not
ported: the Cairo backend (`-dbackend=cairo`, `ly:png->eps-dump`).

Output can only be identical to that of the same LilyPond build on the same
platform: LilyTub follows the reference build (Homebrew LilyPond 2.26.0 on
arm64 macOS), whose compiler fuses floating-point multiply-adds, and whose
`std::sort` is libc++'s; LilyTub reproduces both (see `misc::contract` and
`cxx_sort.rs`), and uses the system's fonts through the same Fontconfig
rules.
