---
repo: "Varcain/GuitarRackCraft"
name: "GuitarRackCraft"
description: "Guitar LV2 host app for Android with X11 GUI support + Neural Amp Modeler / TONE3000 integration + experimental Windows VST plugin support"
readmeQualityOk: true
url: "https://github.com/Varcain/GuitarRackCraft"
language: "C++"
languages: ["C++", "Kotlin"]
languagePcts: [46, 33]
topics: ["android", "audio", "dsp", "guitar", "lv2", "music-production", "x11", "vst", "vst-plugin", "vst-plugins"]
stars: 35
forks: 14
openIssues: 2
closedIssues: 1
watchers: 0
contributors: 1
recentReleases: 1
createdAt: "2026-02-27T04:52:17Z"
lastCommitAt: "2026-12-17T10:19:19Z"
lastReleaseAt: "2026-10-01T12:21:04Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 81
undervaluedScore: 48
maintainers: ["Varcain"]
openGraphImageUrl: "https://opengraph.githubassets.com/1d6aa11ddbf459e45c6ee0947baf81d5d7b0baa298a89bc3bc5c4f8a13b6462a/Varcain/GuitarRackCraft"
---

# Guitar RackCraft

A real-time guitar effects processor for Android. Hosts 120+ LV2 audio plugins in a chainable rack interface with low-latency audio via Oboe and native plugin UIs rendered through a custom X11/EGL emulation layer.

It also includes **experimental** support for hosting Windows VST2/VST3 plugins (x86/x64) directly on-device via Wine + FEX emulation (see [Windows VST plugins](#windows-vst-plugins)).

## Features

- Chain multiple LV2 plugins with drag-and-drop reordering
- Real-time audio processing with low-latency Oboe I/O
- Native X11 plugin UIs rendered on Android via custom X11 server + EGL
- Host Windows VST2/VST3 plugins (x86/x64) via Wine + FEX emulation - see [Windows VST plugins](#windows-vst-plugins)
- Neural amp modeling (NAM, AIDA-X)
- Play along with up to 8 tracks (backing tracks, guitar DIs, recordings): each played dry, as recorded or through the effects chain (reamping), with volume, pan, offset, loop and saved sessions; export the mix as WAV or FLAC
- Audio recording (raw input + processed output)
- Preset save/restore
