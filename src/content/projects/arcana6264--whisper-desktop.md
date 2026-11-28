---
repo: "arcana6264/whisper_desktop"
name: "whisper_desktop"
description: "Whisper GUI use rust."
readmeQualityOk: true
url: "https://github.com/arcana6264/whisper_desktop"
language: "Rust"
languages: ["Rust"]
languagePcts: [100]
stars: 162
forks: 14
openIssues: 1
closedIssues: 8
watchers: 3
contributors: 1
recentReleases: 0
createdAt: "2023-02-18T01:06:03Z"
lastCommitAt: "2026-11-28T12:05:24Z"
lastReleaseAt: "2026-03-08T13:39:14Z"
status: "thriving"
tags: []
healthScore: 88
undervaluedScore: 23
maintainers: ["arcana6264"]
openGraphImageUrl: "https://opengraph.githubassets.com/0097181eb14f119cf78d9f1a8df2b4ba181580a2cfc2eef15a9766878213aaa8/arcana6264/whisper_desktop"
---

# Whisper Desktop

Desktop transcription built with GPUI and transcribe.cpp.

The interface uses `gpui-component` buttons, dropdowns, and switches. Language
and translation controls are available directly on both transcription pages.
File transcription supports TXT, SRT, and LRC output; real-time transcription
always saves plain TXT. Model, compute, and microphone selection remain in
Settings; choosing **Windows default input** follows later Windows
default-device changes.

Real-time transcription uses a model's native incremental stream when
available. Batch-only models, including Whisper, use a buffered adapter that
transcribes after detected silence and at periodic bounded intervals.

## Build

Requirements:

- Windows 10/11 x64
- Rust stable with the `x86_64-pc-windows-msvc` target
- Visual Studio C++ build tools and CMake
