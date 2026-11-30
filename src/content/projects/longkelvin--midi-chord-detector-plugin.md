---
repo: "LongKelvin/midi-chord-detector-plugin"
name: "midi-chord-detector-plugin"
description: "A lightweight MIDI plugin for midi real-time chord detection in DAWs"
readmeQualityOk: true
url: "https://github.com/LongKelvin/midi-chord-detector-plugin"
language: "C++"
languages: ["C++"]
languagePcts: [72]
topics: ["chord-recognition", "daw", "midi", "music", "music-production-tools", "vst3"]
stars: 31
forks: 2
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 5
recentReleases: 0
createdAt: "2026-01-25T06:24:33Z"
lastCommitAt: "2026-11-30T14:13:33Z"
lastReleaseAt: "2026-05-25T16:38:45Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 73
undervaluedScore: 33
maintainers: ["LongKelvin", "kelvin-sg1", "diflecta"]
openGraphImageUrl: "https://opengraph.githubassets.com/ac30ab58f71d0196f6688e095a0804b03e39d67b1a56ec71488db03f3efda44e/LongKelvin/midi-chord-detector-plugin"
fundingLinks: ["GITHUB:https://github.com/LongKelvin"]
---

# MIDI Chord Detector

A real-time MIDI chord detection VST3 plugin with **pattern-based interval matching** for jazz, live performance, and composition.

## Overview

MIDI Chord Detector analyzes incoming MIDI notes and identifies chords in real-time using a pattern-based interval matching algorithm with 60+ chord patterns.

**Key Features:**
- 60+ chord patterns (triads, 7ths, 9ths, 11ths, 13ths, altered dominants)
- Real-time detection with confidence scoring
- Slash chord notation for inversions
- Sustain pedal support
- Zero latency MIDI pass-through
- Optional built-in instrument: SoundFont (.sf2) and SFZ (.sfz, via sfizz) player with bundled Grand, Upright and Electric Pianos (incl. Salamander Grand and CP80/Wurlitzer/Pianet SFZ), plus your own .sf2/.sfz files
- MIDI file player with track selection, loop and DAW-tempo sync
- Detect from DAW MIDI, a MIDI device, a MIDI file, or all of them
- Musician-first UI: lead-sheet chord symbol, notes coloured by chord function (root / 3rd / 5th / 7th / extension) on note chips, grand staff and keyboard, a strip of recently played chords, and a "Listening to" bar with a live activity light per MIDI source
