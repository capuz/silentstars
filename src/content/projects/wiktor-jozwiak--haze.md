---
repo: "wiktor-jozwiak/haze"
name: "haze"
description: "Tone editor, librarian and practice rig for the BOSS KATANA MkII and Gen 3 on Linux, Windows and macOS. Rust, Slint software renderer, no GPU. Built with Claude."
readmeQualityOk: true
url: "https://github.com/wiktor-jozwiak/haze"
language: "Rust"
languages: ["Rust", "Slint"]
languagePcts: [77, 21]
topics: ["boss-katana", "drum-machine", "guitar", "guitar-practice", "linux", "looper", "midi", "rust", "slint", "sysex"]
stars: 25
forks: 3
openIssues: 1
closedIssues: 2
watchers: 1
contributors: 4
recentReleases: 3
createdAt: "2026-11-21T14:11:36Z"
lastCommitAt: "2026-12-08T13:46:50Z"
lastReleaseAt: "2026-12-07T14:03:49Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 93
undervaluedScore: 45
maintainers: ["wiktor-jozwiak", "AsylumDEG", "dj-nahuel"]
openGraphImageUrl: "https://opengraph.githubassets.com/fad26a5d09aa56161be28b367f2c553f94ba5d76eab937e49af9f33895aef520/wiktor-jozwiak/haze"
---

# Haze

**A tone editor, librarian and practice rig for the BOSS KATANA MkII and Gen 3 on Linux, Windows and macOS, written in Rust and drawn on the CPU.**

**[Tour](#tour) · [What you get](#what-you-get) · [Why it is light](#why-it-is-light) ·
[Supported amps](#supported-amps) · [Download](#download) · [Real numbers wanted](#real-numbers-wanted) · [Community](#community) · [Develop](#develop)**

Haze talks to the amp the way BOSS Tone Studio does, over USB MIDI and SysEx, and adds what Tone Studio
never had: a Linux version, a library you can search, setlists, a stage view, and a practice room with drums,
a looper and a speed trainer. When the amp is not plugged in, the same rig runs on the computer through
any audio interface.

| | What it does | Needs |
|---|---|---|
| **Amp mode** | edits the KATANA (MkII or Gen 3) live: every block, the chain order, A/B, undo; reads and writes its channels | the amp on USB |
| **PC mode** | plays the rig on the computer: amp models, effects, cab IR, tuner, drums, looper | an audio interface, or just a DI file |
