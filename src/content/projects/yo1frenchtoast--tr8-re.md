---
repo: "yo1frenchtoast/tr8-re"
name: "tr8-re"
description: "Roland TR-8 (v1.61) firmware reverse engineering and patcher: motion recording, per-instrument length, bar chain up to 8 bars, conditional trigs, solo, per-track live effects, kit and knob lock and recall. Build your firmware in the browser with the web flasher."
readmeQualityOk: true
url: "https://github.com/yo1frenchtoast/tr8-re"
homepage: "https://yo1frenchtoast.github.io/tr8-re/"
language: "Python"
languages: ["Python", "C"]
languagePcts: [47, 24]
topics: ["drum-machine", "firmware", "firmware-patch", "reverse-engineering", "roland", "tr-8", "web-flasher", "custom-firmware", "cortex-m3", "midi"]
stars: 11
forks: 1
openIssues: 1
closedIssues: 8
watchers: 4
contributors: 3
recentReleases: 10
createdAt: "2026-11-11T21:59:48Z"
lastCommitAt: "2026-12-27T18:24:38Z"
lastReleaseAt: "2026-12-21T21:27:31Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 97
undervaluedScore: 57
maintainers: ["yo1frenchtoast", "claude"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1454543680/b8b3dff3-c686-433b-af7e-1b6518183180"
---

# tr8-re

Unofficial custom firmware for the **Roland TR-8** drum machine (system v1.61, not the TR-8S): a
free patcher that adds new features, and the reverse engineering behind it.

- **Sequencer:** motion recording and step locks, a length per instrument (polyrhythm), a bar chain
  of up to 8 bars, conditional trigs (A:B and probability).
- **Patterns and kits:** each pattern remembers its kit and its knob and fader values; lock a
  state and come back to it in one gesture.
- **Effects:** hidden delay and reverb types, effects by MIDI CC, FX focus (one track into the
  reverb or delay while you hold its button).
- **Live playing:** solo, steady timing when USB is connected.

**Web flasher: <https://yo1frenchtoast.github.io/tr8-re/>**. Tick one or more mods, drop Roland's
official update, download the patched `TR8_UPD.BIN`. Everything runs in the browser. What changed
in each release: [CHANGELOG.md](https://github.com/yo1frenchtoast/tr8-re/blob/HEAD/CHANGELOG.md).

This repository contains **no Roland code**. You download the official update from Roland; the
patcher checks that it is exactly v1.61 and writes a modified copy that the TR-8's own updater
accepts.
