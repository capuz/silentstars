---
repo: "60cycle/redbean"
name: "redbean"
description: "VST3 / AU / standalone plugin that runs the original Line 6 PODxt firmware on an emulated 8051 + SHARC DSP. Bring your own firmware."
readmeQualityOk: true
url: "https://github.com/60cycle/redbean"
homepage: "https://github.com/60cycle/redbean/releases/latest"
language: "C++"
languages: ["C++", "HTML"]
languagePcts: [70, 23]
topics: ["8051", "amp-modeler", "audio-plugin", "audio-unit", "emulator", "firmware", "guitar-effects", "juce", "line6", "podxt"]
stars: 7
forks: 1
openIssues: 1
closedIssues: 1
watchers: 0
contributors: 1
recentReleases: 4
createdAt: "2026-12-11T19:08:28Z"
lastCommitAt: "2026-12-16T16:45:54Z"
lastReleaseAt: "2026-12-12T21:33:05Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 90
undervaluedScore: 40
maintainers: ["patrickiel"]
openGraphImageUrl: "https://opengraph.githubassets.com/34e7705575fbc5c7aaf8c156cb2bc8dab0c679326c437c0da84445b40afafea3/60cycle/redbean"
fundingLinks: ["KO_FI:https://ko-fi.com/patrickiel"]
---

# Redbean

An audio plugin (VST3, Audio Unit on macOS, and standalone app) that runs the original firmware of the Line 6 PODxt guitar amp modeler: the 8051 host that drives the front panel, LCD and MIDI, and the Analog Devices SHARC DSP that makes the sound. It doesn't model the sound; it runs the unit's own program, so the sound is the unit's.

You supply the firmware: the PODxt update file as Line 6 distributes it (see [Getting the firmware](#getting-the-firmware)). The plugin contains none.

## What it needs

- **Windows** 10 or 11, 64-bit. Nothing else has to be installed.
- **macOS** 10.15 or later, on Apple Silicon or Intel.
- **Linux** on x86-64 with glibc 2.35 or later: Ubuntu 22.04, Debian 12, Fedora 36 or anything newer.
- A host that loads VST3 plugins or, on macOS, Audio Units (Logic, GarageBand), or the standalone app.

The unit's face is drawn by the system's web view: WebView2 on Windows (part of Windows 11, and on nearly every Windows 10; the installer downloads and installs it from Microsoft where it is missing), WebKitGTK on Linux (`libwebkit2gtk-4.1`).
