---
repo: "scottvr/vizbin"
name: "vizbin"
description: "Take a blob. Pretend it is an image. Vary the lie until the truth starts to show. Widths are hypotheses, vizbin is your visual stride spectrometer."
readmeQualityOk: true
url: "https://github.com/scottvr/vizbin"
homepage: "http://blehg.paperclipmaximizer.ai/vizbin/"
language: "Python"
languages: ["Python"]
languagePcts: [98]
topics: ["blob", "file-format-detection", "reverse-engineering", "stride", "bin-to-img", "reversing-app", "reversing", "spectroscope"]
stars: 34
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-08-19T18:55:31Z"
lastCommitAt: "2026-12-29T14:33:03Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 81
undervaluedScore: 37
maintainers: ["scottvr", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/9065c009a0204034ba84fad5a22024092115fc4fe82dc23a6329ebd7b72fba58/scottvr/vizbin"
---

# vizbin

**Take a blob. Pretend it is an image. Vary the lie until the truth starts to show.**

`vizbin` is a small, format-agnostic tool that renders arbitrary byte streams as
images so that hidden structure in unknown data becomes visible. It's useful for
poking at executables, firmware, memory dumps, database files, packet captures,
compressed/encrypted payloads, and any other blob you don't have a parser for
yet.

Two ideas drive it:

- **Width is a probe.** Choosing an image width is really a *hypothesis* about
  stride, record length, page size, or row width. The right width makes repeated
  records, tables, and section boundaries snap into alignment.
- **Projection is a probe.** The same bytes viewed as grayscale, RGB, entropy,
  byte-class, deltas, or bitplanes reveal different classes of structure.

Vary both and let human vision do the first pass of reconnaissance.

**See it in action:** the [gallery](https://github.com/scottvr/vizbin/blob/main/docs/GALLERY.md) shows real renders — the
projections, channel composition, contact sheets, text mode, and the binary diff.
