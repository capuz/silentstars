---
repo: "Ztraqto/Ferritron"
name: "Ferritron"
description: "Rust audio plugin framework: VST3 / CLAP / ARA 2, web & GPU editors, crash isolation, hot reload, GPU DSP"
originalDescription: "Rust audio plugin framework: VST3 / CLAP / ARA 2, web & GPU editors, crash isolation, hot reload, GPU DSP"
descriptionLang: "ja"
readmeQualityOk: true
url: "https://github.com/Ztraqto/Ferritron"
language: "Rust"
languages: ["Rust"]
languagePcts: [84]
topics: ["ara", "audio", "audio-plugin", "clap", "dsp", "plugin-framework", "rust", "vst3", "webview2", "wgpu"]
stars: 21
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 3
createdAt: "2026-11-07T06:05:47Z"
lastCommitAt: "2026-12-21T14:39:07Z"
lastReleaseAt: "2026-12-21T14:39:53Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 75
undervaluedScore: 18
maintainers: ["Ztraqto"]
openGraphImageUrl: "https://opengraph.githubassets.com/0f34681dd7df1ea041a21040b60ebea3e02454a8d71eb94c55caac26d45d0fa2/Ztraqto/Ferritron"
---

# Ferritron

[English](https://github.com/Ztraqto/Ferritron/blob/HEAD/README.en.md) | **Japanese**

A simple, fast, and extensible audio plugin framework written in Rust.

> **Status: early development.** Ferritron currently builds stereo **effects and instruments** as **VST3 / CLAP for Windows** (on macOS, version 2.0.0 Alpha 4 confirmed AU / VST3 / CLAP working on Intel Macs; Apple Silicon is not yet confirmed). It supports sample-accurate automation, state saving, built-in bypass, multilingual support, **HTML/JS and GPU editors**, and **hot reload** (rebuild while the DAW keeps running). The samples pass Steinberg's official VST3 validator (full test 537/537) and clap-validator (0 failures). For the design and roadmap, see [docs/architecture.md](https://github.com/Ztraqto/Ferritron/blob/HEAD/docs/architecture.md).

## New in 2.5.0 Alpha 8

These are new features since 2.1.0 Alpha 6 (2.2.0 Alpha 7 was not released on its own, so it is included here). There are no breaking changes.
For details, see the "2.5.0 Alpha 8" and "2.2.0 Alpha 7" sections of [CHANGELOG.md](https://github.com/Ztraqto/Ferritron/blob/HEAD/CHANGELOG.md).
