---
repo: "atsushieno/midicci"
name: "midicci"
description: "MIDI-CI tools and libraries in C++, and a fully featured software MIDI 2.0 keyboard"
readmeQualityOk: true
url: "https://github.com/atsushieno/midicci"
language: "C++"
languages: ["C++"]
languagePcts: [98]
stars: 5
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2025-06-13T10:38:10Z"
lastCommitAt: "2026-12-22T08:56:07Z"
lastReleaseAt: "2026-06-27T06:00:15Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 65
undervaluedScore: 43
maintainers: ["atsushieno"]
openGraphImageUrl: "https://opengraph.githubassets.com/54b19db1cbaf04f1f8d527ee339bc3288a75a4c7bf8bae3e30d846719076cf01/atsushieno/midicci"
---

## midicci: MIDI-CI tools and libraries in C++, and a fully featured software MIDI 2.0 keyboard

**midicci** is a MIDI-CI tools and libraries in C++. It comes with a fully featured MIDI 2.0 keyboar application that supports various standard MIDI-CI properties.

@atsushieno does not know any other MIDI-CI product that actually achieves the MIDI 2.0 functionality at this level, as either software or hardware. (KORG MIDI 2.0 products can interact with each other in their non-standard parameter list dialect.)

### Supported MIDI 2.0 Features

`(lib)midicci` and `midicci-app` support the following features:

- UMP outputs
- MIDI-CI standard properties: `AllCtrlList`, `ProgramList`, `State` (with `fullState` resId)
- and any foundational technology behind those (such as basic MIDI-CI messaging)

## Build, Install, and Use midicci

### Binary Packages

Binary packages are available in the [Releases](https://github.com/atsushieno/midicci/releases) page:

- **Linux**: DEB, RPM, and TXZ packages
- **macOS**: DMG (drag-and-drop app bundle) and ZIP archives
- **Windows**: ZIP archives (with optional NSIS installer when available)
