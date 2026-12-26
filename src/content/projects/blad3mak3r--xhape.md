---
repo: "Blad3Mak3r/xhape"
name: "xhape"
description: "Open-source software for live visuals, projection mapping, media playback, lighting and timecode-based show control."
readmeQualityOk: true
url: "https://github.com/Blad3Mak3r/xhape"
homepage: "https://xhape.app"
language: "Rust"
languages: ["Rust"]
languagePcts: [75]
stars: 5
forks: 0
openIssues: 4
closedIssues: 46
watchers: 0
contributors: 3
recentReleases: 10
createdAt: "2026-11-03T16:04:33Z"
lastCommitAt: "2026-12-26T19:40:47Z"
lastReleaseAt: "2026-12-04T15:35:10Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "funded", "release_machine"]
healthScore: 98
undervaluedScore: 67
maintainers: ["Blad3Mak3r", "github-actions[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1444519364/bbb4af29-6148-41f2-bb6d-a48fad12ebc6"
fundingLinks: ["GITHUB:https://github.com/Blad3Mak3r"]
---

# Xhape

**Professional live visuals and show control for the stage.**

A native desktop application for live entertainment, built with Rust and Slint: perform video live in VJ mode, or run a timecoded show in CUE mode.

[VJ mode](#vj-mode) ·
[CUE mode](#cue-mode) ·
[Download](#download) ·
[Documentation](#documentation) ·
[Building from source](#building-from-source) ·
[Status](#status)

## What is Xhape

Xhape is a desktop application for people who run the visuals and the technical side of live shows. It has two modes:
VJ mode, a clip launcher for performing video live on one or many screens, and CUE mode, a timeline that generates
timecode and fires cues for the show's lights, video, sound and operators. Both are controlled from the keyboard, MIDI
controllers and OSC, and both treat a missing device as a normal state to explain and fix, never as a reason to
refuse to open a project.

It is made for:
